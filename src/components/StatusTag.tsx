import type { ReviewStatus } from '../types/konverter'

const statusLabel: Record<ReviewStatus, string> = {
  pending: 'Pending review',
  accepted: 'Accepted',
  edited: 'Edited',
  rejected: 'Rejected',
}

export function StatusTag({ status }: { status: ReviewStatus }) {
  return <span className={`status-tag ${status}`}>{statusLabel[status]}</span>
}
