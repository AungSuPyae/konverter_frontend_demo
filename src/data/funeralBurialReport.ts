export interface PublicationSubsection {
  id: string
  title: string
  readerSectionId?: string
}

export interface PublicationSection {
  id: string
  title: string
  children: PublicationSubsection[]
}

export type ReportBlock =
  | { type: 'paragraph'; number: string; text: string; footnotes?: number[] }
  | { type: 'quote'; text: string; footnotes?: number[] }
  | { type: 'heading'; level: 3; text: string }
  | { type: 'list'; items: Array<{ text: string; footnote?: number }> }

export interface ReaderSection {
  id: string
  title: string
  blocks: ReportBlock[]
}

export const previewMetadata = {
  title: 'Funeral and Burial Instructions: Report',
  author: 'Victorian Law Reform Commission',
  publishedDate: '14 December 2016',
  jurisdiction: 'Victoria, Australia',
  citation: 'Victorian Law Reform Commission, Funeral and Burial Instructions (Report No 35, 2016)',
}

export const frontMatter = [
  'Preface',
  'Terms of reference',
  'Glossary',
  'Executive summary',
  'Recommendations',
]

export const publicationSections: PublicationSection[] = [
  {
    id: 'chapter-1',
    title: '1. Introduction',
    children: [
      { id: 'origins', title: 'Origins', readerSectionId: 'origins' },
      { id: 'previous-reviews', title: 'Previous reviews by law reform commissions', readerSectionId: 'previous-reviews' },
      { id: 'our-process', title: 'Our process', readerSectionId: 'our-process' },
      { id: 'structure-of-report', title: 'Structure of the report', readerSectionId: 'structure-of-report' },
    ],
  },
  {
    id: 'chapter-2',
    title: '2. Current law',
    children: [
      { id: 'current-law-introduction', title: 'Introduction' },
      { id: 'common-law', title: 'Funeral and burial instructions in the common law' },
      { id: 'legislation', title: 'Funeral and burial instructions in legislation' },
      { id: 'current-law-conclusion', title: 'Conclusion' },
    ],
  },
  {
    id: 'chapter-3',
    title: '3. Disputes',
    children: [
      { id: 'disputes-introduction', title: 'Introduction' },
      { id: 'talking-about-death', title: 'Society’s reluctance to talk about death' },
      { id: 'features-of-disputes', title: 'Features of funeral and burial disputes' },
      { id: 'families', title: 'Families more likely to experience funeral and burial disputes' },
      { id: 'disputes-conclusion', title: 'Conclusion' },
    ],
  },
  {
    id: 'chapter-4',
    title: '4. Community values',
    children: [
      { id: 'community-values-introduction', title: 'Introduction' },
      { id: 'individual-autonomy', title: 'Respect for the individual autonomy of the deceased' },
      { id: 'needs-of-bereaved', title: 'Respect for the needs of the bereaved in their time of grief' },
      { id: 'burial-without-delay', title: 'The need to bury the body without delay' },
      { id: 'time-to-say-goodbye', title: 'The need to take the time to say goodbye and make inclusive arrangements' },
      { id: 'community-values-conclusions', title: 'Conclusions' },
    ],
  },
  {
    id: 'chapter-5',
    title: '5. Options for reform',
    children: [
      { id: 'options-introduction', title: 'Introduction' },
      { id: 'option-1', title: 'Option 1: Enshrine the common law position in legislation' },
      { id: 'option-2', title: 'Option 2: Make appropriate arrangements after considering relevant factors' },
      { id: 'option-3', title: 'Option 3: Allow people to leave binding instructions' },
      { id: 'option-4', title: 'Option 4: Allow people to appoint a funeral and burial agent' },
      { id: 'alternative-options', title: 'Alternative options' },
    ],
  },
  {
    id: 'chapter-6',
    title: '6. Proposed legislative regime',
    children: [
      { id: 'regime-introduction', title: 'Introduction' },
      { id: 'foundational-issues', title: 'Foundational issues' },
      { id: 'funeral-agent', title: 'Funeral and burial agent' },
      { id: 'funeral-instructions', title: 'Funeral and burial instructions' },
      { id: 'no-instructions', title: 'Where no funeral and burial instructions have been left' },
    ],
  },
  {
    id: 'chapter-7',
    title: '7. Right of interment and cremation',
    children: [
      { id: 'interment-introduction', title: 'Introduction' },
      { id: 'right-of-interment', title: 'Right of interment' },
      { id: 'cremation', title: 'Cremation' },
      { id: 'further-review', title: 'Further review' },
    ],
  },
  {
    id: 'chapter-8',
    title: '8. Which court or tribunal should hear disputes?',
    children: [
      { id: 'court-introduction', title: 'Introduction' },
      { id: 'law-and-practice', title: 'Law and practice' },
      { id: 'court-responses', title: 'Responses' },
      { id: 'court-conclusions', title: 'Conclusions' },
    ],
  },
  {
    id: 'chapter-9',
    title: '9. Mediation',
    children: [
      { id: 'mediation-introduction', title: 'Introduction' },
      { id: 'mediation-responses', title: 'Responses' },
      { id: 'mediation-conclusions', title: 'Conclusions' },
    ],
  },
  {
    id: 'chapter-10',
    title: '10. Conclusion',
    children: [{ id: 'conclusion', title: 'Read conclusion' }],
  },
]

export const appendices = [
  'Appendix A: Submissions',
  'Appendix B: Consultations',
  'Appendix C: Funeral and burial instructions online survey',
  'Appendix D: Australian cases involving funeral and burial disputes',
  'Appendix E: Alaskan disposition document',
  'Bibliography',
]

export const introductionSections: ReaderSection[] = [
  {
    id: 'origins',
    title: 'Origins',
    blocks: [
      { type: 'paragraph', number: '1.1', text: 'On 25 June 2015, the Commission initiated a community law reform project on funeral and burial instructions.' },
      { type: 'paragraph', number: '1.2', text: 'One of the functions of the Commission stated by legislation is to examine, report and make recommendations on relatively minor legal issues of general community concern. “Relatively minor” means limited in size and scope, but does not mean that the subject matter of an inquiry is insignificant. Often, the matter is of substantial personal and community significance.', footnotes: [1] },
      { type: 'paragraph', number: '1.3', text: 'The topic of funeral and burial instructions was put to the Commission by a community member. A recently deceased member of her family had said to various people that she wanted to be cremated and have her ashes scattered in a place that was meaningful to her. However, the deceased’s executors, who were also family members of the deceased, chose not to abide by those instructions, as was their right under Victorian law. This caused significant distress for the community member who told the Commission of the devastating impact on her family.' },
      { type: 'paragraph', number: '1.4', text: 'The community member was of the view that the law should change so that people are able to leave binding instructions about what happens to their body when they die. At present, the deceased’s executor (if they have a will) or likely administrator (if they do not have a will) has near-absolute authority over how the deceased’s body and ashes are disposed of, irrespective of any instructions the deceased may have left.', footnotes: [2, 3, 4] },
      { type: 'paragraph', number: '1.5', text: 'In its preliminary investigations, the Commission discovered that few Victorians knew that their instructions in relation to the disposal of their body were not legally binding. Nor did they know who had the right to dispose of their body or what that right entailed.' },
      { type: 'paragraph', number: '1.6', text: 'The proposition that funeral and burial instructions are not binding derives from 19th century England, when the law assumed people wished to have a Christian burial, and when cremation was regarded as distasteful. In Williams v Williams, Justice Kay held:', footnotes: [5] },
      { type: 'quote', text: '“If there be no property in a dead body it is impossible that by will or any other instrument the body can be disposed of.”', footnotes: [6] },
      { type: 'paragraph', number: '1.7', text: 'When considering whether to initiate this inquiry, the Commission observed that the society in which this law is now implemented is much more diverse. Many people reject religion or have no religious beliefs. Blended and cross-cultural families are commonplace, as is support for individual autonomy. A corresponding diversity of opinion now exists about how a person should be honoured through their funeral and burial arrangements.', footnotes: [7] },
      { type: 'paragraph', number: '1.8', text: 'Also persuasive in the Commission’s deliberations were the views of judges who questioned the adequacy of the law’s response to funeral and burial disputes. In the New South Wales case of Warner v Levitt, Justice Brownie observed:' },
      { type: 'quote', text: 'It is … an unhappy fact that the parliament has not seen fit to enact any statute to deal with the topic so that judges have had to deal with cases as and when they are brought forward, on very short notice, on imperfect evidentiary material, and in circumstances which all concerned find distressing.', footnotes: [8] },
      { type: 'paragraph', number: '1.9', text: 'A review of case law over the past 30 years revealed that 47 funeral and burial disputes had been determined by Australian courts, seven of which had taken place in Victoria. However, the Commission’s preliminary investigations revealed that the actual number of disputes within the community was much higher.', footnotes: [9, 10] },
      { type: 'paragraph', number: '1.10', text: 'Consequently, the Commission determined that a review of the law on funeral and burial instructions would be of significant benefit to the community.' },
      { type: 'paragraph', number: '1.11', text: 'The scope of the Commission’s terms of reference was limited to determining the extent to which the law should uphold a person’s instructions regarding their final disposal. Matters such as the law relating to tissue donation fall outside the terms of reference.' },
      { type: 'paragraph', number: '1.12', text: 'The terms of reference can be found on page viii.' },
    ],
  },
  {
    id: 'previous-reviews',
    title: 'Previous reviews by law reform commissions',
    blocks: [
      { type: 'paragraph', number: '1.13', text: 'Reviews by other law reform commissions were of great assistance to the Commission in its preliminary investigation into the issue of funeral and burial instructions. These include:' },
      {
        type: 'list',
        items: [
          { text: 'the Queensland Law Reform Commission', footnote: 11 },
          { text: 'the Law Reform Commission of Western Australia', footnote: 12 },
          { text: 'the Law Commission of New Zealand', footnote: 13 },
          { text: 'the Ontario Law Reform Commission.', footnote: 14 },
        ],
      },
    ],
  },
  {
    id: 'our-process',
    title: 'Our process',
    blocks: [
      { type: 'paragraph', number: '1.14', text: 'The Commission Chair, the Hon. Philip Cummins AM, established a Division which he chaired. The Division members were Liana Buchanan, Helen Fatouros, Bruce Gardner PSM, Dr Ian Hardingham QC, His Honour David Jones AM, Eamonn Moran PSM QC, Alison O’Brien and the Hon. Frank Vincent AO QC.' },
      { type: 'heading', level: 3, text: 'Submissions' },
      { type: 'paragraph', number: '1.15', text: 'In November 2015, the Commission published a consultation paper that identified current law and suggested different options for reform. The consultation paper invited members of the community who had been affected by the law, and/or had a view on what the law should be, to make a submission. The deadline for submissions was 21 December 2015.' },
      { type: 'paragraph', number: '1.16', text: 'The Commission received 39 submissions, the majority of which are available on the Commission’s website. A list of the stakeholders who made submissions is at Appendix A.' },
      { type: 'heading', level: 3, text: 'Consultations' },
      { type: 'paragraph', number: '1.17', text: 'Throughout the course of this inquiry, the Commission undertook 31 formal consultations with individuals and groups that had particular knowledge or experience in this area.' },
      { type: 'paragraph', number: '1.18', text: 'Consultations were undertaken in metropolitan Melbourne and regional Victoria. Commission staff met with funeral directors, grief counsellors, faith leaders, court representatives, lawyers, alternative dispute resolution practitioners, academics, representatives from government agencies, and people and groups who had been affected by the law relating to the arrangement of funerals and burials.' },
      { type: 'paragraph', number: '1.19', text: 'A list of individuals and organisations the Commission consulted with during the course of this community law reform project is at Appendix B.' },
      { type: 'heading', level: 3, text: 'Survey' },
      { type: 'paragraph', number: '1.20', text: 'The Commission conducted an online survey that was directed to people who had an interest in funeral and burial planning and/or had been involved in a funeral and burial dispute. The survey aimed to find out whether the current law in Victoria aligned with community values and, if not, the community’s views about what legal regime should take its place.' },
      { type: 'paragraph', number: '1.21', text: 'The survey received 311 responses. The questions can be found in Appendix C.' },
    ],
  },
  {
    id: 'structure-of-report',
    title: 'Structure of the report',
    blocks: [
      { type: 'paragraph', number: '1.22', text: 'This report is divided into ten chapters.' },
      { type: 'paragraph', number: '1.23', text: 'Chapter 2 outlines the law on funeral and burial wishes in Australia and four comparable foreign jurisdictions.' },
      { type: 'paragraph', number: '1.24', text: 'Chapter 3 examines the reasons for, and common features of, funeral and burial disputes. Several case studies are included to demonstrate the nature of these disputes and the harm they cause.' },
      { type: 'paragraph', number: '1.25', text: 'Chapter 4 reviews the values that underpin the views expressed by community members in relation to funeral and burial instructions.' },
      { type: 'paragraph', number: '1.26', text: 'Chapter 5 considers the community’s views on the law reform options identified in the Commission’s consultation paper. The Commission concludes that an Act enabling people to leave binding funeral and burial instructions and/or appoint a funeral and burial agent should be adopted in Victoria.' },
      { type: 'paragraph', number: '1.27', text: 'Chapter 6 sets out the details of the Commission’s proposed legislative regime after examining community feedback on the issues under consideration.' },
      { type: 'paragraph', number: '1.28', text: 'Chapter 7 explores the interaction between the Commission’s proposed legislative regime and the requirements for lawfully disposing of a body in Victoria.' },
      { type: 'paragraph', number: '1.29', text: 'Chapter 8 considers which court and/or tribunal should hear funeral and burial disputes under the Commission’s proposed legislative regime.' },
      { type: 'paragraph', number: '1.30', text: 'Chapter 9 assesses the role mediation could play in assisting people to resolve funeral and burial disputes.' },
      { type: 'paragraph', number: '1.31', text: 'Chapter 10 concludes this report.' },
    ],
  },
]

export const introductionFootnotes = [
  'Victorian Law Reform Commission Act 2000 (Vic) s 5(1)(b).',
  'The executor or likely administrator may dispose of the body as they wish, provided that the disposal is lawful, reasonable and does not improperly exclude family and friends. See Leeburn v Derndorfer (2004) 14 VR 100, 104 and related authorities.',
  'Ashes should be treated with appropriate respect and reverence: Leeburn v Derndorfer (2004) 14 VR 100, 106–7 [27].',
  'Chapter 2 sets out the law on funeral and burial instructions in more detail.',
  'R v Price (1884) 12 QBD 247, 253.',
  '(1882) 20 Ch D 659, 665.',
  'A blended family is made up of members of separate families, usually as a result of the parents’ repartnering.',
  '(1994) 7 BPR 15,110, 15,110.',
  'See Appendix D for Australian court decisions concerning funeral and burial disputes over the preceding 30 years.',
  'Preliminary consultations with Austin Health, the Australian Funeral Directors Association and Victorian Aboriginal Legal Service in August 2015.',
  'Queensland Law Reform Commission, A Review of the Law in Relation to the Final Disposal of a Dead Body, Final Report No 69 (2011).',
  'Law Reform Commission of Western Australia, Aboriginal Customary Laws, Final Report No 94 (2005).',
  'Law Commission (New Zealand), Death, Burial and Cremation: A New Law for Contemporary New Zealand, Report No 134 (2015).',
  'Ontario Law Reform Commission, Administration of Estates of Deceased Persons, Report (1991).',
]
