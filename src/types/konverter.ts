export type Stage = 'upload' | 'review' | 'metadata' | 'approval' | 'preview'
export type ConfidenceBand = 'high' | 'med' | 'low'
export type ReviewStatus = 'pending' | 'accepted' | 'edited' | 'rejected'
export type ReviewType = 'metadata' | 'heading' | 'table' | 'figure'

export interface DocumentSummary {
  id: string
  title: string
  fileName: string
  pages: number
  publisher: string
}

export interface SourceEvidence {
  page: number
  html: string
}

export interface ReviewItem {
  id: string
  type: ReviewType
  label: string
  page: number
  confidence: number
  band: ConfidenceBand
  title: string
  kind: 'kv' | 'text' | 'table'
  status: ReviewStatus
  text?: string
  note?: string
  keyValues?: Array<[string, string]>
  source: SourceEvidence
}

export interface DocumentMetadata {
  title: string
  author: string
  publishedDate: string
  jurisdiction: string
  citation: string
}

export interface ProcessingStep {
  id: string
  label: string
  detail?: string
}

export type ProcessingState = 'idle' | 'running' | 'failed' | 'complete'
