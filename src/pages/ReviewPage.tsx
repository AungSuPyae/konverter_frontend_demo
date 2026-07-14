import { Check, FileText, Pencil, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConfidenceBadge } from '../components/ConfidenceBadge'
import { StatusTag } from '../components/StatusTag'
import { useKonverter } from '../state/KonverterContext'
import type { ReviewItem, ReviewType } from '../types/konverter'

type Filter = 'all' | 'low' | ReviewType

type Sort = 'conf' | 'page'

function TableExtract() {
  return (
    <div className="extract-box" style={{ padding: 0, overflow: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead><tr><th>Category</th><th>2022–23</th><th>2023–24</th></tr></thead>
        <tbody>
          <tr><td>Complaints received</td><td>34</td><td>51</td></tr>
          <tr><td>Referrals to conciliation</td><td>12</td><td>19</td></tr>
        </tbody>
      </table>
    </div>
  )
}

export function ReviewPage() {
  const navigate = useNavigate()
  const {
    reviewItems,
    reviewLoading,
    pendingCount,
    resolvedCount,
    setReviewStatus,
    updateReviewText,
    unlock,
    showToast,
  } = useKonverter()
  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<Sort>('conf')
  const [selectedId, setSelectedId] = useState('i1')
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState('')
  const [showDetailMobile, setShowDetailMobile] = useState(false)

  useEffect(() => {
    unlock('metadata')
  }, [unlock])

  const filteredItems = useMemo(() => {
    let list = [...reviewItems]
    if (filter === 'low') list = list.filter((item) => item.band === 'low')
    else if (filter !== 'all') list = list.filter((item) => item.type === filter)
    list.sort(sort === 'conf' ? (a, b) => a.confidence - b.confidence : (a, b) => a.page - b.page)
    return list
  }, [filter, reviewItems, sort])

  const selected = reviewItems.find((item) => item.id === selectedId) ?? filteredItems[0]
  const percent = reviewItems.length ? Math.round((resolvedCount / reviewItems.length) * 100) : 0

  const act = async (item: ReviewItem, status: 'accepted' | 'rejected') => {
    await setReviewStatus(item.id, status)
    showToast(status === 'accepted' ? 'Item accepted' : 'Item rejected')
    setEditing(false)
  }

  const beginEdit = (item: ReviewItem) => {
    if (item.kind === 'table' || item.kind === 'kv') {
      void setReviewStatus(item.id, 'edited')
      showToast('Opened for structured edit')
      return
    }
    setEditing(true)
    setEditText(item.text ?? '')
  }

  const saveEdit = async (item: ReviewItem) => {
    await updateReviewText(item.id, editText)
    setEditing(false)
    showToast('Edit saved')
  }

  const continueToMetadata = () => {
    unlock('metadata')
    navigate('/metadata')
  }

  return (
    <section className="screen active" aria-labelledby="review-heading">
      <div className="section-title" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow">Stage 2 of 5</span>
          <h2 id="review-heading" style={{ marginTop: 8 }}>Review dashboard</h2>
        </div>
        <button className="btn btn-primary btn-sm" onClick={continueToMetadata}>Continue to metadata →</button>
      </div>

      <div className="review-progress" role="group" aria-label="Review progress">
        <div className="rp-head">
          <span className="rp-count"><b>{resolvedCount}</b> of <b>{reviewItems.length}</b> items reviewed</span>
          <span className={`rp-pending ${pendingCount === 0 ? 'done' : ''}`}>{pendingCount === 0 ? 'All items reviewed' : `${pendingCount} still need attention`}</span>
        </div>
        <div className="rp-bar"><div className="rp-fill" style={{ width: `${percent}%` }} /></div>
      </div>

      <div className="toolbar">
        <div className="tb-control">
          <label htmlFor="show-filter">Show</label>
          <select id="show-filter" className="sel" value={filter} onChange={(event) => { setFilter(event.target.value as Filter); setShowDetailMobile(false) }}>
            <option value="all">All items</option>
            <option value="low">Low confidence</option>
            <option value="metadata">Metadata</option>
            <option value="heading">Headings</option>
            <option value="table">Tables</option>
            <option value="figure">Figures</option>
          </select>
        </div>
        <div className="tb-control">
          <label htmlFor="sort-filter">Sort</label>
          <select id="sort-filter" className="sel" value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
            <option value="conf">Lowest confidence first</option>
            <option value="page">Page order</option>
          </select>
        </div>
      </div>

      <p className="mobile-hint">Tap a flagged item to review it.</p>
      <div className={`review-grid ${showDetailMobile ? 'show-detail' : ''}`}>
        <div className="queue">
          <div className="queue-head"><span>Flagged queue</span><span>{filteredItems.length} item{filteredItems.length === 1 ? '' : 's'}</span></div>
          <div className="qlist" role="listbox" aria-label="Flagged items">
            {reviewLoading && <div style={{ padding: 20 }}>Loading review items…</div>}
            {!reviewLoading && filteredItems.length === 0 && <div style={{ padding: '26px 16px', color: 'var(--muted)', fontSize: 13, textAlign: 'center' }}>No items match this filter.</div>}
            {filteredItems.map((item) => (
              <button
                key={item.id}
                className="qitem"
                role="option"
                aria-selected={selected?.id === item.id}
                aria-current={selected?.id === item.id ? 'true' : undefined}
                onClick={() => { setSelectedId(item.id); setEditing(false); setShowDetailMobile(true) }}
              >
                <div className="qitem-top">
                  <span className="typechip">{item.label}</span>
                  <ConfidenceBadge band={item.band} score={item.confidence} />
                  <span className="pg">p.{item.page}</span>
                </div>
                <div className="qitem-txt">{item.title}</div>
                <div className="qitem-bot"><StatusTag status={item.status} /></div>
              </button>
            ))}
          </div>
        </div>

        <div className="detail">
          {selected ? (
            <>
              <button className="mobile-back" type="button" onClick={() => setShowDetailMobile(false)}>← Back to flagged queue</button>
              <div className="detail-head">
                <span className="typechip">{selected.label}</span>
                <ConfidenceBadge band={selected.band} score={selected.confidence} />
                <StatusTag status={selected.status} />
                <span className="mono" style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted)' }}>page {selected.page}</span>
              </div>
              <div className="detail-body">
                <h3 style={{ marginBottom: 14 }}>{selected.title}</h3>
                {selected.note && <div className="callout"><FileText />{selected.note}</div>}
                <div className="field-label">Extracted result</div>

                {editing && selected.kind === 'text' ? (
                  <>
                    <textarea className="extract-input" rows={3} value={editText} onChange={(event) => setEditText(event.target.value)} autoFocus />
                    <div style={{ display: 'flex', gap: 8, margin: '12px 0 18px' }}>
                      <button className="btn btn-primary btn-sm" onClick={() => saveEdit(selected)}>Save</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}>Cancel</button>
                    </div>
                  </>
                ) : selected.kind === 'kv' ? (
                  <dl className="kv">{selected.keyValues?.map(([key, value]) => <div key={key} style={{ display: 'contents' }}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
                ) : selected.kind === 'table' ? <TableExtract /> : (
                  <div className="extract-box">{selected.text || <span style={{ color: 'var(--muted)' }}>— empty —</span>}</div>
                )}

                <div className="field-label" style={{ marginTop: 8 }}>Where this came from</div>
                <div className="detail-source">
                  <div className="detail-source-head"><FileText />Source evidence<span className="mono">p.{selected.source.page}</span></div>
                  <div className="page-doc"><div className="page-sheet" dangerouslySetInnerHTML={{ __html: selected.source.html }} /></div>
                </div>
              </div>
              <div className="actionbar">
                <button className="btn btn-outline" disabled={selected.status === 'accepted'} onClick={() => act(selected, 'accepted')}><Check />Accept</button>
                <button className="btn btn-outline" onClick={() => beginEdit(selected)}><Pencil />Edit</button>
                <button className="btn btn-danger" disabled={selected.status === 'rejected'} onClick={() => act(selected, 'rejected')}><X />Reject</button>
                <div className="spacer" />
                <span className="mono" style={{ fontSize: 11, color: 'var(--muted)', alignSelf: 'center' }}>Logged to audit trail</span>
              </div>
            </>
          ) : <div className="detail-body" style={{ color: 'var(--muted)' }}>Select a flagged item.</div>}
        </div>
      </div>
    </section>
  )
}
