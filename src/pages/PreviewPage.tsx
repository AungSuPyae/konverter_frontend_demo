import { ArrowLeft, Check, ChevronDown, ChevronRight, Download, FileText, Info } from 'lucide-react'
import { Fragment, useEffect, useRef, useState, type MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConfidenceBadge } from '../components/ConfidenceBadge'
import {
  appendices,
  frontMatter,
  introductionFootnotes,
  introductionSections,
  previewMetadata,
  publicationSections,
  type ReportBlock,
} from '../data/funeralBurialReport'
import { downloadAccessibleHtml, downloadJsonLd } from '../lib/download'
import { useKonverter } from '../state/KonverterContext'

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function FootnoteLinks({ footnotes }: { footnotes?: number[] }) {
  if (!footnotes?.length) return null

  return (
    <sup className="reader-footnote-links">
      {footnotes.map((footnote, index) => (
        <Fragment key={footnote}>
          {index > 0 ? ', ' : ' '}
          <a href={`#footnote-${footnote}`} aria-label={`Footnote ${footnote}`}>{footnote}</a>
        </Fragment>
      ))}
    </sup>
  )
}

function ReportContentBlock({ block }: { block: ReportBlock }) {
  if (block.type === 'heading') return <h3>{block.text}</h3>

  if (block.type === 'quote') {
    return (
      <blockquote>
        {block.text}
        <FootnoteLinks footnotes={block.footnotes} />
      </blockquote>
    )
  }

  if (block.type === 'list') {
    return (
      <ul className="reader-source-list">
        {block.items.map((item) => (
          <li key={item.text}>
            {item.text}
            <FootnoteLinks footnotes={item.footnote ? [item.footnote] : undefined} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="reader-numbered-paragraph">
      <span className="reader-paragraph-number" aria-hidden="true">{block.number}</span>
      <p>
        <span className="sr-only">Paragraph {block.number}. </span>
        {block.text}
        <FootnoteLinks footnotes={block.footnotes} />
      </p>
    </div>
  )
}

export function PreviewPage() {
  const navigate = useNavigate()
  const { showToast, resetWorkflow } = useKonverter()
  const [expandedSections, setExpandedSections] = useState<Set<string>>(() => new Set(['chapter-1']))
  const [readerOpen, setReaderOpen] = useState(false)
  const [readerTarget, setReaderTarget] = useState('origins')
  const publicationTitleRef = useRef<HTMLHeadingElement>(null)
  const chapterTitleRef = useRef<HTMLHeadingElement>(null)
  const readerWasOpened = useRef(false)

  useEffect(() => {
    if (readerOpen) {
      readerWasOpened.current = true
      chapterTitleRef.current?.focus({ preventScroll: true })
      document.getElementById(readerTarget)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
    } else if (readerWasOpened.current) {
      publicationTitleRef.current?.focus({ preventScroll: true })
    }
  }, [readerOpen, readerTarget])

  const toggleSection = (sectionId: string) => {
    setExpandedSections((current) => {
      const next = new Set(current)
      if (next.has(sectionId)) next.delete(sectionId)
      else next.add(sectionId)
      return next
    })
  }

  const downloadHtml = () => {
    downloadAccessibleHtml(previewMetadata)
    showToast('Accessible page (HTML) downloaded')
  }

  const downloadJson = () => {
    downloadJsonLd(previewMetadata)
    showToast('Metadata (JSON-LD) downloaded')
  }

  const newUpload = () => {
    resetWorkflow()
    navigate('/upload')
    showToast('Ready for a new document')
  }

  const showUnavailableContent = (event: MouseEvent<HTMLAnchorElement>, title: string) => {
    event.preventDefault()
    showToast(`${title} is listed from the report; Chapter 1 contains the full preview content`)
  }

  const openReader = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault()
    setReaderTarget(sectionId)
    setReaderOpen(true)
  }

  const navigateWithinReader = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault()
    setReaderTarget(sectionId)
    document.getElementById(sectionId)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="screen active" aria-labelledby="preview-heading">
      <div className="section-title preview-titlebar">
        <div>
          <span className="eyebrow">Stage 5 of 5</span>
          <h2 id="preview-heading">Landing page preview</h2>
        </div>
        <div className="preview-title-actions">
          <ConfidenceBadge band="high" score={1} compact />
          <span className="sr-only">Approved preview</span>
          <button className="btn btn-primary btn-sm" onClick={downloadHtml}><Download />Download</button>
        </div>
      </div>

      <div className="banner banner-info preview-banner">
        <Info />
        <div>
          This is a read-only preview of the generated accessible page. Expand a chapter to view its subsections, then select a Chapter 1 subsection to read the extracted report content.
        </div>
      </div>

      <div className="preview-grid">
        <div className="published">
          <div className="pub-browser" aria-hidden="true">
            <span className="pub-dot" /><span className="pub-dot" /><span className="pub-dot" />
            <span className="pub-url">
              {readerOpen
                ? 'konverter.komosion.com/vlrc/funeral-and-burial-instructions/1-introduction'
                : 'konverter.komosion.com/vlrc/funeral-and-burial-instructions'}
            </span>
          </div>

          <article className="vlrc-preview" aria-labelledby={readerOpen ? 'chapter-title' : 'publication-title'}>
            <header className="vlrc-masthead">
              <div className="vlrc-wordmark" aria-label="Victorian Law Reform Commission">
                <img src="https://www.lawreform.vic.gov.au/wp-content/uploads/2021/04/logo.png" alt="VLRC Logo" style={{ width: '150px', height: 'auto' }}/>
              </div>
              <span className="vlrc-masthead-label">Publication</span>
            </header>

            {!readerOpen ? (
              <div className="vlrc-preview-body">
                <div className="vlrc-publication-layout">
                  <div className="vlrc-publication-main">
                    <div className="jurisdiction">{previewMetadata.jurisdiction} · Report 35</div>
                    <h1 id="publication-title" ref={publicationTitleRef} tabIndex={-1}>{previewMetadata.title}</h1>
                    <p className="vlrc-published-date">Report dated September 2016 · Published {previewMetadata.publishedDate}</p>
                    <p className="vlrc-summary">
                      Who should decide what happens at a funeral and burial? At present, the law gives this power to the executor or likely administrator of an estate. A person’s own wishes are not legally binding, even when written in a will.
                    </p>
                    <p className="vlrc-summary">
                      The Commission recommends a new Act that would allow Victorians to leave binding funeral and burial instructions, appoint an agent to control their arrangements, or both.
                    </p>

                    <section className="vlrc-contents" aria-labelledby="contents-heading">
                      <h2 id="contents-heading">Contents</h2>

                      <ul className="vlrc-simple-links" aria-label="Front matter">
                        {frontMatter.map((item) => (
                          <li key={item}>
                            <a href={`#${slugify(item)}`} onClick={(event) => showUnavailableContent(event, item)}>{item}</a>
                          </li>
                        ))}
                      </ul>

                      <div className="vlrc-accordion" aria-label="Report chapters">
                        {publicationSections.map((section) => {
                          const isExpanded = expandedSections.has(section.id)
                          const panelId = `${section.id}-subsections`

                          return (
                            <section className={`vlrc-accordion-item ${isExpanded ? 'is-open' : ''}`} key={section.id}>
                              <h3>
                                <button
                                  type="button"
                                  aria-expanded={isExpanded}
                                  aria-controls={panelId}
                                  onClick={() => toggleSection(section.id)}
                                >
                                  <span>{section.title}</span>
                                  <ChevronDown aria-hidden="true" />
                                </button>
                              </h3>
                              <div id={panelId} hidden={!isExpanded}>
                                <ul>
                                  {section.children.map((child) => (
                                    <li key={child.id}>
                                      <a
                                        href={`#${section.id}-${child.id}`}
                                        onClick={(event) => child.readerSectionId
                                          ? openReader(event, child.readerSectionId)
                                          : showUnavailableContent(event, child.title)}
                                      >
                                        {child.title}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </section>
                          )
                        })}
                      </div>

                      <ul className="vlrc-simple-links vlrc-appendices" aria-label="Appendices and bibliography">
                        {appendices.map((item) => (
                          <li key={item}>
                            <a href={`#${slugify(item)}`} onClick={(event) => showUnavailableContent(event, item)}>{item}</a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <aside className="vlrc-publication-aside" aria-label="Publication downloads">
                    <img
                      src="/funeral-and-burial-cover-560.png"
                      alt="Cover of Funeral and Burial Instructions: Report"
                      className="vlrc-cover"
                    />
                    <a className="vlrc-download" href="/funeral-and-burial-instructions-report.pdf" download>
                      <Download aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                    <div className="vlrc-report-card">
                      <FileText aria-hidden="true" />
                      <div><strong>Report</strong><span>September 2016</span></div>
                    </div>
                  </aside>
                </div>
              </div>
            ) : (
              <div className="vlrc-reader">
                <nav className="vlrc-reader-breadcrumb" aria-label="Breadcrumb">
                  <button type="button" onClick={() => setReaderOpen(false)}>
                    <ArrowLeft aria-hidden="true" />
                    Funeral and Burial Instructions
                  </button>
                  <ChevronRight aria-hidden="true" />
                  <span aria-current="page">1. Introduction</span>
                </nav>

                <div className="vlrc-reader-layout">
                  <nav className="vlrc-reader-nav" aria-labelledby="chapter-contents-heading">
                    <h2 id="chapter-contents-heading">In this chapter</h2>
                    <ul>
                      {introductionSections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            aria-current={readerTarget === section.id ? 'location' : undefined}
                            onClick={(event) => navigateWithinReader(event, section.id)}
                          >
                            {section.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="vlrc-reader-content">
                    <div className="chapter-label">Funeral and Burial Instructions · Report 35</div>
                    <h1 id="chapter-title" ref={chapterTitleRef} tabIndex={-1}>1. Introduction</h1>

                    {introductionSections.map((section) => (
                      <section className="vlrc-reader-section" id={section.id} key={section.id}>
                        <h2>{section.title}</h2>
                        {section.blocks.map((block, index) => (
                          <ReportContentBlock block={block} key={`${section.id}-${block.type}-${index}`} />
                        ))}
                      </section>
                    ))}

                    <details className="reader-footnotes">
                      <summary>References and footnotes ({introductionFootnotes.length})</summary>
                      <ol>
                        {introductionFootnotes.map((footnote, index) => (
                          <li id={`footnote-${index + 1}`} key={footnote}>{footnote}</li>
                        ))}
                      </ol>
                    </details>

                    <nav className="reader-pagination" aria-label="Chapter pagination">
                      <button type="button" onClick={() => showToast('Recommendations is not included in this preview sample')}>
                        <span>Previous</span>
                        Recommendations
                      </button>
                      <button type="button" onClick={() => showToast('Chapter 2 is not included in this preview sample')}>
                        <span>Next</span>
                        2. Current law
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            )}
          </article>
        </div>

        <aside className="pub-side" aria-label="Preview controls">
          <div className="valcard">
            <h4>Accessibility &amp; validation</h4>
            {['Semantic HTML structure', 'Keyboard-accessible accordions', 'Correct heading hierarchy', 'Colour contrast (AA)', 'JSON-LD metadata present'].map((label) => (
              <div className="valrow ok" key={label}><Check />{label}</div>
            ))}
          </div>
          <div className="valcard">
            <h4>Download</h4>
            <div className="valcard-actions">
              <button className="btn btn-primary btn-sm" onClick={downloadHtml}><Download />Accessible page (HTML)</button>
              <button className="btn btn-outline btn-sm" onClick={downloadJson}><Download />Metadata (JSON-LD)</button>
            </div>
          </div>
          <div className="valcard">
            <h4>Navigate</h4>
            <div className="valcard-actions">
              <button className="btn btn-outline btn-sm" onClick={() => navigate('/review')}>Return to review</button>
              <button className="btn btn-outline btn-sm" onClick={() => navigate('/metadata')}>Return to metadata</button>
              <button className="btn btn-ghost btn-sm valcard-new-upload" onClick={newUpload}>Start new upload</button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
