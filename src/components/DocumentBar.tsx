import { useLocation } from 'react-router-dom'
import { mockDocument } from '../data/mockData'
import { useKonverter } from '../state/KonverterContext'
import type { Stage } from '../types/konverter'

const stageMeta: Record<Stage, { n: number; label: string }> = {
  upload: { n: 1, label: 'Upload' },
  review: { n: 2, label: 'Review' },
  metadata: { n: 3, label: 'Metadata' },
  approval: { n: 4, label: 'Approval' },
  preview: { n: 5, label: 'Preview' },
}

export function DocumentBar() {
  const { uploaded, reviewItems, resolvedCount, approvedAt } = useKonverter()
  const location = useLocation()
  const stage = (location.pathname.split('/')[1] || 'upload') as Stage
  const percent = reviewItems.length ? Math.round((resolvedCount / reviewItems.length) * 100) : 0
  const circumference = 94.2
  const offset = circumference - (circumference * percent) / 100

  return (
    <header className="docbar">
      <div>
        <div className="docbar-title">{uploaded ? mockDocument.title : 'No document loaded'}</div>
        <div className="docbar-meta">
          {uploaded ? (
            <>
              <span className="mono">VLRC_…Consultation-Paper.pdf</span><span>·</span>
              <span className="mono">{mockDocument.pages} pages</span><span>·</span>
              <span>{mockDocument.publisher}</span>
            </>
          ) : <span>Upload a legal PDF to begin</span>}
        </div>
      </div>
      {uploaded && (
        <div className="progress-pill">
          <svg className="progress-ring" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="15" fill="none" stroke="#E5E0D5" strokeWidth="4" />
            <circle cx="18" cy="18" r="15" fill="none" stroke="#234A8F" strokeWidth="4" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={offset} transform="rotate(-90 18 18)" />
          </svg>
          <span><b className="mono" style={{ fontWeight: 600 }}>{percent}%</b> reviewed</span>
        </div>
      )}
      <span className="stagechip">{approvedAt && stage === 'approval' ? 'Stage 4 · Approved' : `Stage ${stageMeta[stage].n} · ${stageMeta[stage].label}`}</span>
    </header>
  )
}
