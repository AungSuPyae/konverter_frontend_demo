import { useLocation, useNavigate } from 'react-router-dom'
import { useKonverter } from '../state/KonverterContext'
import type { Stage } from '../types/konverter'

const stages: Array<{ stage: Stage; label: string }> = [
  { stage: 'upload', label: 'Upload' },
  { stage: 'review', label: 'Review flags' },
  { stage: 'metadata', label: 'Metadata' },
  { stage: 'approval', label: 'Approval' },
  { stage: 'preview', label: 'Preview & export' },
]

export function StageRail() {
  const { unlocked, doneStages } = useKonverter()
  const navigate = useNavigate()
  const location = useLocation()
  const active = (location.pathname.split('/')[1] || 'upload') as Stage

  return (
    <nav className="rail" aria-label="Review pipeline">
      <div className="brand">
        <div className="seal-mark" aria-hidden="true">K</div>
        <div>
          <div className="brand-name">Konverter</div>
          <div className="brand-sub">Reviewer Console</div>
        </div>
      </div>
      <div className="rail-label">Pipeline</div>
      {stages.map(({ stage, label }, index) => (
        <button
          key={stage}
          className={`stage ${doneStages.has(stage) ? 'done' : ''}`}
          disabled={!unlocked[stage]}
          aria-current={active === stage ? 'true' : undefined}
          onClick={() => navigate(`/${stage}`)}
        >
          <span className="num"><span>{index + 1}</span></span>
          <span className="txt">{label}</span>
        </button>
      ))}
      <div className="rail-foot">
        Human-in-the-loop review.<br />Every AI decision and edit is <b>logged for audit</b>.
      </div>
    </nav>
  )
}
