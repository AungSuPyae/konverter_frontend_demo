import type { DocumentMetadata } from '../types/konverter'
import { introductionFootnotes, introductionSections, type ReportBlock } from '../data/funeralBurialReport'

function downloadBlob(content: string, type: string, fileName: string): void {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export function downloadAccessibleHtml(metadata: DocumentMetadata): void {
  const escapeHtml = (value: string) => value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

  const renderFootnotes = (footnotes?: number[]) => footnotes?.length
    ? `<sup>${footnotes.map((footnote) => `<a href="#footnote-${footnote}" aria-label="Footnote ${footnote}">${footnote}</a>`).join(', ')}</sup>`
    : ''

  const renderBlock = (block: ReportBlock) => {
    if (block.type === 'heading') return `<h3>${escapeHtml(block.text)}</h3>`
    if (block.type === 'quote') return `<blockquote>${escapeHtml(block.text)}${renderFootnotes(block.footnotes)}</blockquote>`
    if (block.type === 'list') {
      return `<ul>${block.items.map((item) => `<li>${escapeHtml(item.text)}${renderFootnotes(item.footnote ? [item.footnote] : undefined)}</li>`).join('')}</ul>`
    }
    return `<div class="numbered"><span aria-hidden="true">${escapeHtml(block.number)}</span><p><span class="sr-only">Paragraph ${escapeHtml(block.number)}. </span>${escapeHtml(block.text)}${renderFootnotes(block.footnotes)}</p></div>`
  }

  const reportContent = introductionSections
    .map((section) => `<section id="${section.id}"><h2>${escapeHtml(section.title)}</h2>${section.blocks.map(renderBlock).join('')}</section>`)
    .join('')

  const html = `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(metadata.title)}</title>
<style>
body{max-width:78ch;margin:0 auto;padding:2rem;font:16px/1.65 system-ui,sans-serif;color:#1d2430}h1,h2,h3{line-height:1.2}h2{margin-top:2.5rem;color:#165487}.metadata{background:#f4f6f8;padding:1rem}.numbered{display:grid;grid-template-columns:3rem 1fr;gap:.5rem}.numbered>span{font-weight:700;color:#7a2b2b}.numbered p{margin:0 0 1rem}blockquote{border-left:.35rem solid #7a2b2b;background:#f7f2f2;margin:1.5rem 0;padding:1rem}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}a{color:#165487}li{margin:.4rem 0}
</style>
</head>
<body>
<main>
<article>
<h1>${escapeHtml(metadata.title)}</h1>
<dl class="metadata">
<dt>Publisher</dt><dd>${escapeHtml(metadata.author)}</dd>
<dt>Published</dt><dd>${escapeHtml(metadata.publishedDate || '2016')}</dd>
<dt>Jurisdiction</dt><dd>${escapeHtml(metadata.jurisdiction)}</dd>
<dt>Citation</dt><dd>${escapeHtml(metadata.citation)}</dd>
</dl>
<h2>1. Introduction</h2>
${reportContent}
<section aria-labelledby="footnotes-heading">
<h2 id="footnotes-heading">References and footnotes</h2>
<ol>${introductionFootnotes.map((footnote, index) => `<li id="footnote-${index + 1}">${escapeHtml(footnote)}</li>`).join('')}</ol>
</section>
</article>
</main>
</body>
</html>`
  downloadBlob(html, 'text/html;charset=utf-8', 'konverter-accessible-page.html')
}

export function downloadJsonLd(metadata: DocumentMetadata): void {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Report',
    name: metadata.title,
    alternateName: 'Funeral and Burial Instructions: Report',
    author: { '@type': 'GovernmentOrganization', name: metadata.author },
    datePublished: metadata.publishedDate === '14 December 2016' ? '2016-12-14' : metadata.publishedDate,
    inLanguage: 'en-AU',
    reportNumber: '35',
    spatialCoverage: metadata.jurisdiction,
    citation: metadata.citation,
    isbn: '978-0-9943723-7-6',
  }
  downloadBlob(JSON.stringify(data, null, 2), 'application/ld+json;charset=utf-8', 'konverter-metadata.jsonld')
}
