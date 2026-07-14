import { initialReviewItems, mockDocument } from '../data/mockData'
import type { DocumentMetadata, DocumentSummary, ReviewItem, ReviewStatus } from '../types/konverter'

const delay = (ms = 220) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

let reviewItems: ReviewItem[] = structuredClone(initialReviewItems)
let savedMetadata: DocumentMetadata | null = null

export const documentService = {
  async getDocument(): Promise<DocumentSummary> {
    await delay()
    return structuredClone(mockDocument)
  },
}

export const reviewService = {
  async getReviewItems(): Promise<ReviewItem[]> {
    await delay()
    return structuredClone(reviewItems)
  },
  async setStatus(id: string, status: ReviewStatus): Promise<ReviewItem> {
    await delay()
    const item = reviewItems.find((entry) => entry.id === id)
    if (!item) throw new Error('Review item not found')
    item.status = status
    return structuredClone(item)
  },
  async updateText(id: string, text: string): Promise<ReviewItem> {
    await delay()
    const item = reviewItems.find((entry) => entry.id === id)
    if (!item) throw new Error('Review item not found')
    item.text = text
    item.status = 'edited'
    return structuredClone(item)
  },
  async resolveAll(): Promise<ReviewItem[]> {
    await delay()
    reviewItems = reviewItems.map((item) => ({ ...item, status: item.status === 'pending' ? 'accepted' : item.status }))
    return structuredClone(reviewItems)
  },
  reset(): void {
    reviewItems = structuredClone(initialReviewItems)
  },
}

export const metadataService = {
  async save(metadata: DocumentMetadata): Promise<DocumentMetadata> {
    await delay()
    savedMetadata = structuredClone(metadata)
    return structuredClone(metadata)
  },
  getSaved(): DocumentMetadata | null {
    return savedMetadata ? structuredClone(savedMetadata) : null
  },
  reset(): void {
    savedMetadata = null
  },
}

export const approvalService = {
  async approve(): Promise<{ approvedAt: string }> {
    await delay()
    return { approvedAt: new Date().toISOString() }
  },
}
