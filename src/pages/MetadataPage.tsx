import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Info, RotateCcw, TriangleAlert } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { ConfidenceBadge } from '../components/ConfidenceBadge'
import { defaultMetadata } from '../data/mockData'
import { metadataService } from '../services/mockApi'
import { useKonverter } from '../state/KonverterContext'
import type { DocumentMetadata } from '../types/konverter'

const metadataSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  author: z.string().min(1, 'Author / Publisher is required.'),
  publishedDate: z.string().min(1, 'Published date is required. Please confirm one of the AI candidates.'),
  jurisdiction: z.string(),
  citation: z.string(),
})

type MetadataForm = z.infer<typeof metadataSchema>

export function MetadataPage() {
  const navigate = useNavigate()
  const {
    metadata,
    setMetadata,
    metadataResolved,
    setMetadataResolved,
    unlock,
    markDone,
    showToast,
  } = useKonverter()

  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm<MetadataForm>({
    resolver: zodResolver(metadataSchema),
    defaultValues: metadata,
  })

  useEffect(() => reset(metadata), [metadata, reset])
  const publishedDate = watch('publishedDate')

  const onSubmit = async (values: MetadataForm) => {
    const saved = await metadataService.save(values as DocumentMetadata)
    setMetadata(saved)
    setMetadataResolved(true)
    unlock('approval')
    markDone('metadata')
    markDone('review')
    showToast('Metadata saved · moving to approval')
    navigate('/approval')
  }

  const resetSuggestions = () => {
    reset(defaultMetadata)
    setMetadata(defaultMetadata)
    setMetadataResolved(false)
    showToast('Reset to AI suggestions')
  }

  return (
    <section className="screen active" aria-labelledby="metadata-heading">
      <div className="section-title" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow">Stage 3 of 5</span>
          <h2 id="metadata-heading" style={{ marginTop: 8 }}>Edit metadata</h2>
        </div>
        <span className={`banner ${metadataResolved ? 'banner-ok' : 'banner-warn'}`} style={{ padding: '8px 12px' }}>
          {metadataResolved ? <Check /> : <TriangleAlert />}
          <span>{metadataResolved ? 'Metadata saved' : <><b>1</b> unresolved issue</>}</span>
        </span>
      </div>

      <div className="meta-grid">
        <form className="panel" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="panel-head"><h3>Document metadata</h3><span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted)' }}>Correct before approval</span></div>
          <div className="panel-pad">
            <div className="form-row">
              <label htmlFor="metadata-title">Title <span className="req" aria-label="required">*</span><ConfidenceBadge band="high" score={0.97} /></label>
              <input id="metadata-title" className={`input ${errors.title ? 'err' : ''}`} {...register('title')} />
              {errors.title && <div className="err-msg show"><TriangleAlert />{errors.title.message}</div>}
            </div>

            <div className="form-row">
              <label htmlFor="metadata-author">Author / Publisher <span className="req" aria-label="required">*</span><ConfidenceBadge band="high" score={0.95} /></label>
              <input id="metadata-author" className={`input ${errors.author ? 'err' : ''}`} {...register('author')} />
              {errors.author && <div className="err-msg show"><TriangleAlert />{errors.author.message}</div>}
            </div>

            <div className="form-row">
              <label htmlFor="metadata-date">Published date <span className="req" aria-label="required">*</span><ConfidenceBadge band="low" score={0.41} /></label>
              <input id="metadata-date" className={`input ${errors.publishedDate || !publishedDate ? 'err' : ''}`} placeholder="e.g. 2025" {...register('publishedDate')} />
              {(errors.publishedDate || !publishedDate) && (
                <div className="err-msg show"><TriangleAlert />{errors.publishedDate?.message ?? 'Published date is required. AI found two candidate dates and could not decide — please confirm.'}</div>
              )}
              <div className="hint">AI candidates: <span className="mono">2025</span> (cover) or <span className="mono">March 2024</span> (footer). Choose the correct year.</div>
            </div>

            <div className="form-row">
              <label htmlFor="metadata-jurisdiction">Jurisdiction <ConfidenceBadge band="med" score={0.72} /></label>
              <input id="metadata-jurisdiction" className="input" {...register('jurisdiction')} />
            </div>

            <div className="form-row">
              <label htmlFor="metadata-citation">Citation <ConfidenceBadge band="med" score={0.68} /></label>
              <input id="metadata-citation" className="input mono" {...register('citation')} />
              <div className="hint">Confirm the citation follows AGLC (Australian Guide to Legal Citation) house style.</div>
            </div>

            <div className="divider" style={{ margin: '6px 0 18px' }} />
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save metadata'}</button>
              <button className="btn btn-outline" type="button" onClick={() => navigate('/review')}>Cancel</button>
              <button className="btn btn-ghost" type="button" onClick={resetSuggestions}><RotateCcw />Reset to AI suggestion</button>
            </div>
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="panel panel-pad">
            <div className="field-label">Source evidence</div>
            <div className="evidence">
              Metadata was extracted from the document cover and title verso. The <b>published date</b> is ambiguous because two dates appear on different pages.
              <span className="src">↳ Cover page (p.1) · Title verso (p.2)</span>
            </div>
            <div className="page-doc" style={{ height: 280, marginTop: 14, border: '1px solid var(--line)', borderRadius: 8 }}>
              <div className="page-sheet">
                <h4>Victorian Law Reform Commission</h4>
                <p style={{ fontSize: 13, color: 'var(--ink)' }}><b>Change or Suppression Practices</b><br />Review of the 2021 Prohibition Act</p>
                <p>Consultation Paper · <span className="hl">2025</span></p>
                <p style={{ marginTop: 30, color: '#889' }}>Melbourne, Victoria</p>
                <p style={{ color: '#889', fontSize: 10 }}>Printed <span className="hl lo">March 2024</span></p>
                <span className="page-num">Page 1</span>
              </div>
            </div>
          </div>
          <div className="banner banner-info"><Info /><div>Fields marked <b>Low</b> or <b>Medium</b> confidence are worth a close check. Every change is recorded in the audit trail.</div></div>
        </div>
      </div>
    </section>
  )
}
