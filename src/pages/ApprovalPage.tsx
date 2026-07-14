import { Check, CircleCheck, TriangleAlert, X } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockDocument } from '../data/mockData'
import { approvalService } from '../services/mockApi'
import { useKonverter } from '../state/KonverterContext'

const manualChecklist = [
  { key: 'headings' as const, title: 'Heading structure checked', sub: 'Confirm chapter hierarchy is correct' },
  { key: 'tables' as const, title: 'Tables & figures checked', sub: '1 table, 1 figure flagged' },
  { key: 'citations' as const, title: 'Citations checked', sub: 'Verify AGLC house style' },
  { key: 'a11y' as const, title: 'Accessibility output ready', sub: 'WCAG 2.1 checks pass' },
]

export function ApprovalPage() {
  const navigate = useNavigate()
  const {
    pendingCount,
    reviewItems,
    metadata,
    setMetadata,
    metadataResolved,
    setMetadataResolved,
    manualChecks,
    toggleManualCheck,
    setAllManualChecks,
    resolveAllReviews,
    approvalReady,
    approvedAt,
    setApprovedAt,
    unlock,
    markDone,
    showToast,
  } = useKonverter()
  const [modalOpen, setModalOpen] = useState(false)
  const confirmRef = useRef<HTMLButtonElement | null>(null)

  const reasons = useMemo(() => {
    const list: string[] = []
    if (pendingCount) list.push(`${pendingCount} flagged item${pendingCount !== 1 ? 's' : ''} still pending`)
    if (!metadataResolved) list.push('the published date is unresolved')
    const manual = Object.values(manualChecks).filter((value) => !value).length
    if (manual) list.push(`${manual} checklist confirmation${manual !== 1 ? 's' : ''} outstanding`)
    return list
  }, [manualChecks, metadataResolved, pendingCount])

  const autoResolve = async () => {
    await resolveAllReviews()
    setAllManualChecks(true)
    if (!metadataResolved) {
      setMetadata({ ...metadata, publishedDate: '2025' })
      setMetadataResolved(true)
    }
    showToast('All tasks resolved (demo)')
  }

  const approve = async () => {
    const result = await approvalService.approve()
    setApprovedAt(result.approvedAt)
    unlock('preview')
    markDone('approval')
    setModalOpen(false)
    showToast('Document approved · output ready to generate')
  }

  const openModal = () => {
    setModalOpen(true)
    window.setTimeout(() => confirmRef.current?.focus(), 0)
  }

  const revoke = () => {
    setApprovedAt(null)
    showToast('Approval revoked')
  }

  return (
    <section className="screen active" aria-labelledby="approval-heading">
      <div className="section-title">
        <span className="eyebrow">Stage 4 of 5</span>
        <h2 id="approval-heading" style={{ marginTop: 8 }}>Approve document</h2>
        <p className="lead">Final human sign-off. The document cannot generate published output until every required task is complete.</p>
      </div>

      {!approvedAt ? (
        <>
          {!approvalReady && (
            <div className="banner banner-warn" style={{ marginBottom: 20 }}>
              <TriangleAlert />
              <div><b>Approval is blocked.</b> You still need to resolve: {reasons.join(', ')}.</div>
            </div>
          )}

          <div className="approve-grid">
            <div className="panel">
              <div className="panel-head"><h3>Approval checklist</h3></div>
              <div style={{ padding: '6px 20px 12px' }}>
                <ul className="checklist">
                  <li className={`check ${pendingCount === 0 ? 'ok' : 'blocked'}`}>
                    <div className="checkbox" role="checkbox" aria-checked={pendingCount === 0} aria-readonly="true"><Check /></div>
                    <div><div className="check-txt">All flagged items reviewed</div><div className="check-sub">{pendingCount ? `${pendingCount} of ${reviewItems.length} items still pending` : `All ${reviewItems.length} items reviewed`}</div></div>
                  </li>
                  <li className={`check ${metadataResolved ? 'ok' : 'blocked'}`}>
                    <div className="checkbox" role="checkbox" aria-checked={metadataResolved} aria-readonly="true"><Check /></div>
                    <div><div className="check-txt">Metadata checked</div><div className="check-sub">{metadataResolved ? 'Published date confirmed' : 'Published date unresolved'}</div></div>
                  </li>
                  {manualChecklist.map((item) => (
                    <li key={item.key} className={`check ${manualChecks[item.key] ? 'ok' : ''}`}>
                      <button
                        type="button"
                        className="checkbox"
                        role="checkbox"
                        aria-checked={manualChecks[item.key]}
                        aria-label={item.title}
                        onClick={() => toggleManualCheck(item.key)}
                      ><Check /></button>
                      <div><div className="check-txt">{item.title}</div><div className="check-sub">{item.sub}</div></div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="actionbar">
                <button className="btn btn-seal" disabled={!approvalReady} onClick={openModal}><CircleCheck />Approve document</button>
                <button className="btn btn-outline" onClick={() => navigate('/review')}>Return to review</button>
                <div className="spacer" />
                <button className="btn btn-ghost btn-danger" onClick={() => showToast('Document returned to author as rejected')}><X />Reject document</button>
                <button className="btn btn-ghost btn-sm" style={{ color: 'var(--muted)' }} onClick={autoResolve}>▸ Auto-resolve (demo)</button>
              </div>
            </div>

            <div className="panel panel-pad">
              <div className="field-label">Document summary</div>
              <ul className="summary-list">
                <li><span className="k">Document title</span><span className="v" style={{ maxWidth: 180 }}>{mockDocument.title}</span></li>
                <li><span className="k">File name</span><span className="v mono" style={{ fontSize: 11 }}>VLRC_…Consultation-Paper.pdf</span></li>
                <li><span className="k">Pages</span><span className="v mono">{mockDocument.pages}</span></li>
                <li><span className="k">Review status</span><span className="v"><span className={`status-tag ${pendingCount ? 'pending' : 'accepted'}`}>{pendingCount ? 'In progress' : 'Reviewed'}</span></span></li>
                <li><span className="k">Metadata status</span><span className="v"><span className={`status-tag ${metadataResolved ? 'accepted' : 'rejected'}`}>{metadataResolved ? 'Complete' : '1 unresolved'}</span></span></li>
                <li><span className="k">Unresolved flags</span><span className="v mono">{pendingCount}</span></li>
              </ul>
            </div>
          </div>
        </>
      ) : (
        <div className="panel approved-seal">
          <div className="seal-badge" aria-hidden="true"><CircleCheck /></div>
          <h2 style={{ fontSize: 24 }}>Document approved</h2>
          <p className="lead" style={{ margin: '8px auto 0' }}>Approved by <b>you</b> on <span className="mono">{new Date(approvedAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })} {new Date(approvedAt).toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit' })}</span>. The accessible output can now be generated and exported.</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22 }}>
            <button className="btn btn-primary" onClick={() => navigate('/preview')}>View landing page preview →</button>
            <button className="btn btn-outline" onClick={revoke}>Revoke approval</button>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="overlay show" onMouseDown={(event) => event.target === event.currentTarget && setModalOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="approve-modal-title" onKeyDown={(event) => event.key === 'Escape' && setModalOpen(false)}>
            <div className="modal-ic"><CircleCheck /></div>
            <h3 id="approve-modal-title">Approve this document?</h3>
            <p>Once approved, Konverter will generate the accessible HTML and JSON-LD output. This action is recorded in the audit trail against your account. You can revoke approval before export.</p>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancel</button>
              <button ref={confirmRef} className="btn btn-seal" onClick={approve}>Yes, approve</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
