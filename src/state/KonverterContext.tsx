import { createContext, useCallback, useContext, useMemo, useState, type PropsWithChildren } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { defaultMetadata } from '../data/mockData'
import { metadataService, reviewService } from '../services/mockApi'
import type { DocumentMetadata, ReviewItem, ReviewStatus, Stage } from '../types/konverter'

type ManualCheckKey = 'headings' | 'tables' | 'citations' | 'a11y'

type ToastState = { message: string; id: number } | null

interface KonverterContextValue {
  uploaded: boolean
  setUploaded: (value: boolean) => void
  processingComplete: boolean
  setProcessingComplete: (value: boolean) => void
  metadata: DocumentMetadata
  setMetadata: (metadata: DocumentMetadata) => void
  metadataResolved: boolean
  setMetadataResolved: (value: boolean) => void
  approvedAt: string | null
  setApprovedAt: (value: string | null) => void
  unlocked: Record<Stage, boolean>
  unlock: (stage: Stage) => void
  doneStages: Set<Stage>
  markDone: (stage: Stage) => void
  reviewItems: ReviewItem[]
  reviewLoading: boolean
  setReviewStatus: (id: string, status: ReviewStatus) => Promise<void>
  updateReviewText: (id: string, text: string) => Promise<void>
  resolveAllReviews: () => Promise<void>
  pendingCount: number
  resolvedCount: number
  manualChecks: Record<ManualCheckKey, boolean>
  toggleManualCheck: (key: ManualCheckKey) => void
  setAllManualChecks: (value: boolean) => void
  approvalReady: boolean
  toastState: ToastState
  showToast: (message: string) => void
  resetWorkflow: () => void
}

const KonverterContext = createContext<KonverterContextValue | null>(null)

const initialUnlocked: Record<Stage, boolean> = {
  upload: true,
  review: false,
  metadata: false,
  approval: false,
  preview: false,
}

const initialManualChecks: Record<ManualCheckKey, boolean> = {
  headings: false,
  tables: false,
  citations: false,
  a11y: false,
}

export function KonverterProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient()
  const [uploaded, setUploaded] = useState(false)
  const [processingComplete, setProcessingComplete] = useState(false)
  const [metadata, setMetadata] = useState<DocumentMetadata>(defaultMetadata)
  const [metadataResolved, setMetadataResolved] = useState(false)
  const [approvedAt, setApprovedAt] = useState<string | null>(null)
  const [unlocked, setUnlocked] = useState(initialUnlocked)
  const [doneStages, setDoneStages] = useState<Set<Stage>>(new Set())
  const [manualChecks, setManualChecks] = useState(initialManualChecks)
  const [toastState, setToastState] = useState<ToastState>(null)

  const { data: reviewItems = [], isLoading: reviewLoading } = useQuery({
    queryKey: ['review-items'],
    queryFn: reviewService.getReviewItems,
  })

  const unlock = useCallback((stage: Stage) => {
    setUnlocked((current) => ({ ...current, [stage]: true }))
  }, [])

  const markDone = useCallback((stage: Stage) => {
    setDoneStages((current) => new Set(current).add(stage))
  }, [])

  const showToast = useCallback((message: string) => {
    setToastState({ message, id: Date.now() })
  }, [])

  const refreshReviews = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['review-items'] })
  }, [queryClient])

  const setReviewStatus = useCallback(async (id: string, status: ReviewStatus) => {
    await reviewService.setStatus(id, status)
    await refreshReviews()
  }, [refreshReviews])

  const updateReviewText = useCallback(async (id: string, text: string) => {
    await reviewService.updateText(id, text)
    await refreshReviews()
  }, [refreshReviews])

  const resolveAllReviews = useCallback(async () => {
    await reviewService.resolveAll()
    await refreshReviews()
  }, [refreshReviews])

  const pendingCount = reviewItems.filter((item) => item.status === 'pending').length
  const resolvedCount = reviewItems.length - pendingCount

  const toggleManualCheck = useCallback((key: ManualCheckKey) => {
    setManualChecks((current) => ({ ...current, [key]: !current[key] }))
  }, [])

  const setAllManualChecks = useCallback((value: boolean) => {
    setManualChecks({ headings: value, tables: value, citations: value, a11y: value })
  }, [])

  const approvalReady = pendingCount === 0 && metadataResolved && Object.values(manualChecks).every(Boolean)

  const resetWorkflow = useCallback(() => {
    reviewService.reset()
    metadataService.reset()
    void refreshReviews()
    setUploaded(false)
    setProcessingComplete(false)
    setMetadata(defaultMetadata)
    setMetadataResolved(false)
    setApprovedAt(null)
    setUnlocked(initialUnlocked)
    setDoneStages(new Set())
    setManualChecks(initialManualChecks)
  }, [refreshReviews])

  const value = useMemo<KonverterContextValue>(() => ({
    uploaded,
    setUploaded,
    processingComplete,
    setProcessingComplete,
    metadata,
    setMetadata,
    metadataResolved,
    setMetadataResolved,
    approvedAt,
    setApprovedAt,
    unlocked,
    unlock,
    doneStages,
    markDone,
    reviewItems,
    reviewLoading,
    setReviewStatus,
    updateReviewText,
    resolveAllReviews,
    pendingCount,
    resolvedCount,
    manualChecks,
    toggleManualCheck,
    setAllManualChecks,
    approvalReady,
    toastState,
    showToast,
    resetWorkflow,
  }), [
    uploaded, processingComplete, metadata, metadataResolved, approvedAt, unlocked, unlock,
    doneStages, markDone, reviewItems, reviewLoading, setReviewStatus, updateReviewText,
    resolveAllReviews, pendingCount, resolvedCount, manualChecks, toggleManualCheck,
    setAllManualChecks, approvalReady, toastState, showToast, resetWorkflow,
  ])

  return <KonverterContext.Provider value={value}>{children}</KonverterContext.Provider>
}

export function useKonverter(): KonverterContextValue {
  const value = useContext(KonverterContext)
  if (!value) throw new Error('useKonverter must be used inside KonverterProvider')
  return value
}
