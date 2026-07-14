import { Check, Circle, TriangleAlert } from 'lucide-react'
import type { ConfidenceBand } from '../types/konverter'

interface Props {
  band: ConfidenceBand
  score: number
  compact?: boolean
}

const label: Record<ConfidenceBand, string> = { high: 'High', med: 'Medium', low: 'Low' }
const cls: Record<ConfidenceBand, string> = { high: 'conf--high', med: 'conf--med', low: 'conf--low' }

export function ConfidenceBadge({ band, score, compact = false }: Props) {
  const Icon = band === 'high' ? Check : band === 'low' ? TriangleAlert : Circle
  return (
    <span className={`conf ${cls[band]}`} style={compact ? { fontSize: 12, padding: '5px 10px' } : undefined}>
      <Icon className="ic" aria-hidden="true" />
      {label[band]} <span className="score">{score.toFixed(2)}</span>
    </span>
  )
}
