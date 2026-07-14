import { Check, FileUp, Plus, TriangleAlert } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockDocument, processingSteps } from '../data/mockData'
import { useKonverter } from '../state/KonverterContext'
import type { ProcessingState } from '../types/konverter'

type StepState = 'idle' | 'active' | 'done' | 'fail'

export function UploadPage() {
  const navigate = useNavigate()
  const {
    uploaded,
    setUploaded,
    processingComplete,
    setProcessingComplete,
    unlock,
    markDone,
  } = useKonverter()
  const [fileSelected, setFileSelected] = useState(false)
  const [processingState, setProcessingState] = useState<ProcessingState>(processingComplete ? 'complete' : 'idle')
  const [stepStates, setStepStates] = useState<StepState[]>(() => processingSteps.map(() => 'idle'))
  const [simulateFailure, setSimulateFailure] = useState(false)
  const timerRef = useRef<number | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  const chooseFile = () => {
    fileInputRef.current?.click()
  }

  const acceptFile = () => setFileSelected(true)

  const runProcessing = (shouldFail = false) => {
    setUploaded(true)
    setProcessingComplete(false)
    setProcessingState('running')
    setStepStates(processingSteps.map(() => 'idle'))
    setSimulateFailure(shouldFail)

    let index = 0
    const advance = () => {
      setStepStates((current) => current.map((state, i) => {
        if (i < index) return 'done'
        if (i === index) return 'active'
        return state === 'done' ? state : 'idle'
      }))

      if (shouldFail && index === 3) {
        setStepStates((current) => current.map((state, i) => i === 3 ? 'fail' : state))
        setProcessingState('failed')
        return
      }

      if (index >= processingSteps.length - 1) {
        timerRef.current = window.setTimeout(() => {
          setStepStates(processingSteps.map(() => 'done'))
          setProcessingState('complete')
          setProcessingComplete(true)
          unlock('review')
          markDone('upload')
        }, 650)
        return
      }

      index += 1
      timerRef.current = window.setTimeout(advance, index === 1 ? 500 : 900)
    }

    advance()
  }

  const retry = () => runProcessing(false)

  return (
    <section className="screen active" aria-labelledby="upload-heading">
      <div className="upload-wrap">
        <span className="eyebrow">Stage 1 of 5</span>
        <h2 id="upload-heading" style={{ fontSize: 26, marginTop: 8 }}>Upload document</h2>
        <p className="lead">Submit a legal or policy PDF to begin. Konverter ingests the file, detects its structure, and extracts metadata before handing it to you for review. Processing runs in the background and is not instant.</p>

        {processingState === 'idle' && !processingComplete ? (
          <div>
            {!fileSelected ? (
              <>
                <input
                  ref={fileInputRef}
                  className="sr-only"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(event) => event.target.files?.[0] && acceptFile()}
                />
                <div
                  className="dropzone"
                  role="button"
                  tabIndex={0}
                  aria-label="Upload area. Activate to choose a PDF, or drop a file here."
                  onClick={chooseFile}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      chooseFile()
                    }
                  }}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault()
                    if (event.dataTransfer.files[0]?.type === 'application/pdf') acceptFile()
                  }}
                >
                  <div className="dz-ic" aria-hidden="true"><FileUp /></div>
                  <h3>Drag &amp; drop your document here</h3>
                  <p className="dz-hint">or <span style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'underline' }}>choose a file</span> from your computer</p>
                  <p className="dz-hint"><span className="mono">PDF only</span> · up to 200 MB · typically 200–600 pages</p>
                </div>
              </>
            ) : (
              <div>
                <div className="filecard">
                  <div className="file-ic" aria-hidden="true">PDF</div>
                  <div className="file-meta">
                    <div className="file-name">{mockDocument.fileName}</div>
                    <div className="file-sub"><span className="mono">4.7 MB</span> · <span className="mono">PDF</span> · <span className="mono">{mockDocument.pages} pages</span></div>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => setFileSelected(false)}>Clear file</button>
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                  <button className="btn btn-primary" onClick={() => runProcessing(false)}><Plus />Upload document</button>
                  <button className="btn btn-outline" onClick={() => setFileSelected(false)}>Cancel</button>
                </div>
              </div>
            )}

            <div className="demo-note"><b>Prototype:</b> a sample VLRC consultation paper is pre-loaded. Choose the file, then upload to watch the live processing sequence.</div>
          </div>
        ) : (
          <div className="panel panel-pad" style={{ marginTop: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
              <h3 style={{ fontSize: 17, fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Processing document</h3>
              <span className="stagechip" style={{
                color: processingState === 'failed' ? 'var(--lo)' : processingState === 'complete' ? 'var(--hi)' : 'var(--accent)',
                borderColor: processingState === 'failed' ? 'var(--lo-line)' : processingState === 'complete' ? 'var(--hi-line)' : '#C4D5EF',
              }}>
                {processingState === 'failed' ? 'Failed' : processingState === 'complete' ? 'Complete' : <>Running<span className="dots" aria-hidden="true"><i /><i /><i /></span></>}
              </span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 6px' }}>You'll be moved to review automatically once the document is ready. You can leave this page — processing continues in the background.</p>

            <div className="proc">
              <ol>
                {processingSteps.map((step, index) => {
                  const state = stepStates[index]
                  return (
                    <li key={step.id} className={state === 'idle' ? '' : state}>
                      <span className="dot">
                        {state === 'active' ? <span className="spinner" /> : <span>{index + 1}</span>}
                      </span>
                      <span className="lbl">{step.label} {step.detail && <span style={{ color: 'var(--muted)', fontWeight: 400 }}>— {step.detail}</span>}</span>
                    </li>
                  )
                })}
              </ol>
            </div>

            {processingState === 'failed' && (
              <div className="banner banner-err" style={{ marginTop: 8 }}>
                <TriangleAlert />
                <div><b>Structure detection failed.</b> The layout model timed out on a scanned page. Your upload is saved — you can retry the failed step without re-uploading.</div>
              </div>
            )}

            {processingState === 'complete' && (
              <div className="banner banner-ok" style={{ marginTop: 8 }}>
                <Check />
                <div><b>Ready for review.</b> 5 items were flagged for your attention.</div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              {processingState === 'complete' && (
                <button className="btn btn-primary" onClick={() => navigate('/review')}>Open review dashboard →</button>
              )}
              {processingState === 'failed' && (
                <button className="btn btn-outline btn-danger" onClick={retry}>Retry failed step</button>
              )}
              {processingState === 'running' && !simulateFailure && (
                <button className="btn btn-ghost" onClick={() => runProcessing(true)}>Simulate a failure</button>
              )}
            </div>
          </div>
        )}

        {uploaded && processingComplete && processingState === 'idle' && (
          <button className="btn btn-primary" onClick={() => navigate('/review')}>Open review dashboard</button>
        )}
      </div>
    </section>
  )
}
