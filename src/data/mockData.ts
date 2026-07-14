import type { DocumentMetadata, DocumentSummary, ProcessingStep, ReviewItem } from '../types/konverter'

export const mockDocument: DocumentSummary = {
  id: 'vlrc-change-suppression-2025',
  title: 'Change or Suppression Practices — Consultation Paper',
  fileName: 'VLRC_Change-or-Suppression-Practices_Consultation-Paper.pdf',
  pages: 312,
  publisher: 'Victorian Law Reform Commission',
}

export const processingSteps: ProcessingStep[] = [
  { id: 'upload', label: 'Document uploaded' },
  { id: 'ingest', label: 'Ingesting document', detail: 'Docling extracts text, layout, tables' },
  { id: 'extract', label: 'Extracting content' },
  { id: 'structure', label: 'Detecting structure', detail: 'chapters, sections, footnotes' },
  { id: 'metadata', label: 'Extracting metadata' },
  { id: 'confidence', label: 'Scoring confidence & flagging' },
  { id: 'ready', label: 'Ready for review' },
]

export const defaultMetadata: DocumentMetadata = {
  title: 'Change or Suppression Practices: Review of the 2021 Prohibition Act — Consultation Paper',
  author: 'Victorian Law Reform Commission',
  publishedDate: '',
  jurisdiction: 'Victoria, Australia',
  citation: 'VLRC, Change or Suppression Practices (Consultation Paper, 2025)',
}

export const initialReviewItems: ReviewItem[] = [
  {
    id: 'i1', type: 'metadata', label: 'Metadata', page: 1, confidence: 0.41, band: 'low',
    title: 'Published date could not be resolved', kind: 'kv', status: 'pending',
    keyValues: [
      ['Field', 'Published date'],
      ['AI candidate A', '2025 (cover page)'],
      ['AI candidate B', 'March 2024 (footer)'],
      ['Chosen', '— none —'],
    ],
    source: { page: 1, html: '<h4>Victorian Law Reform Commission</h4><p><b>Change or Suppression Practices</b></p><p>Consultation Paper · <span class="hl">2025</span></p><p style="color:#889;font-size:10px;margin-top:26px">Printed <span class="hl lo">March 2024</span></p><span class="page-num">Page 1</span>' },
  },
  {
    id: 'i2', type: 'heading', label: 'Heading', page: 47, confidence: 0.58, band: 'low',
    title: 'Heading level may be misclassified', kind: 'text', status: 'pending',
    text: 'Effectiveness of the Act',
    note: 'Detected as Heading 3, but formatting and numbering suggest this opens a new chapter (Heading 2).',
    source: { page: 47, html: '<p style="color:#889">3. Review scope</p><p class="hl" style="font-size:13px;font-weight:600;color:var(--ink)">Effectiveness of the Act</p><p>The Commission examined whether the Act has reduced the incidence of change or suppression practices across Victoria…</p><span class="page-num">Page 47</span>' },
  },
  {
    id: 'i3', type: 'table', label: 'Table', page: 52, confidence: 0.66, band: 'med',
    title: 'Table structure needs confirmation', kind: 'table', status: 'pending',
    note: 'Column boundaries were inferred. Confirm the header row and that no cells have merged incorrectly.',
    source: { page: 52, html: '<p>Reported matters by category:</p><p class="hl" style="font-size:10px;line-height:1.5">Category&nbsp;&nbsp;|&nbsp;&nbsp;2022–23&nbsp;&nbsp;|&nbsp;&nbsp;2023–24<br>Complaints&nbsp;&nbsp;|&nbsp;&nbsp;34&nbsp;&nbsp;|&nbsp;&nbsp;51<br>Referrals&nbsp;&nbsp;|&nbsp;&nbsp;12&nbsp;&nbsp;|&nbsp;&nbsp;19</p><span class="page-num">Page 52</span>' },
  },
  {
    id: 'i4', type: 'figure', label: 'Figure', page: 58, confidence: 0.70, band: 'med',
    title: 'Figure is missing alt text', kind: 'text', status: 'pending', text: '',
    note: 'Add a text alternative describing the figure for screen-reader users (WCAG 1.1.1). Leave blank only if the figure is decorative.',
    source: { page: 58, html: '<p>Figure 2. Referral pathway</p><div style="height:70px;border:1px dashed var(--line-2);border-radius:4px;display:grid;place-items:center;color:#aab;font-size:10px" class="hl">[ flowchart image ]</div><span class="page-num">Page 58</span>' },
  },
  {
    id: 'i5', type: 'metadata', label: 'Citation', page: 2, confidence: 0.68, band: 'med',
    title: 'Citation format may not match AGLC', kind: 'text', status: 'pending',
    text: 'VLRC, Change or Suppression Practices (Consultation Paper, 2025)',
    note: 'Confirm this follows the Australian Guide to Legal Citation house style.',
    source: { page: 2, html: '<p style="color:#889">Suggested citation</p><p class="hl" style="font-size:11px">Victorian Law Reform Commission, Change or Suppression Practices (Consultation Paper, 2025)</p><span class="page-num">Page 2</span>' },
  },
]
