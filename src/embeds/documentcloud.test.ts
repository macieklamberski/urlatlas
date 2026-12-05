import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { documentcloud } from './documentcloud.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.documentcloud.org/documents/22187494-chino_2019-20_attachments#document/p14',
    'document',
    { documentId: '22187494', slug: 'chino_2019-20_attachments', pageFragment: 'p14' },
  ],
  [
    'https://www.documentcloud.org/documents/2690873-WA-AG-Documents-20151024.html#document/p33/a271811',
    'document',
    {
      documentId: '2690873',
      slug: 'WA-AG-Documents-20151024',
      pageFragment: 'p33',
      noteFragment: 'a271811',
    },
  ],
  [
    'https://beta.documentcloud.org/documents/20424018-attorney-general-william-barr-resignation-letter',
    'document',
    { documentId: '20424018', slug: 'attorney-general-william-barr-resignation-letter' },
  ],
  [
    'https://embed.documentcloud.org/documents/20705673-open-letter-acj-moud-051021/',
    'document',
    { documentId: '20705673', slug: 'open-letter-acj-moud-051021' },
  ],
  [
    'https://www.documentcloud.org/documents/2702333-Appropriate-and-Responsible-Practices-for.html',
    'document',
    { documentId: '2702333', slug: 'Appropriate-and-Responsible-Practices-for' },
  ],
  [
    'http://www.documentcloud.org/documents/409020-udo-pc-review-august-14.js',
    'document',
    { documentId: '409020', slug: 'udo-pc-review-august-14' },
  ],
  [
    'https://www.documentcloud.org/documents/2702333-Appropriate-and-Responsible-Practices-for',
    'document',
    { documentId: '2702333', slug: 'Appropriate-and-Responsible-Practices-for' },
  ],
  [
    'https://embed.documentcloud.org/documents/28200073/pages/3/',
    'page',
    { documentId: '28200073', page: '3' },
  ],
  [
    'https://embed.documentcloud.org/documents/4104638/annotations/380631/',
    'note',
    { documentId: '4104638', note: '380631' },
  ],
  [
    'https://www.documentcloud.org/documents/2793355-BLS-Jobs-Release/annotations/287733.html',
    'note',
    { documentId: '2793355', slug: 'BLS-Jobs-Release', note: '287733' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://embed.documentcloud.org/documents/20705673-open-letter-acj-moud-051021',
    'document',
    { documentId: '20705673', slug: 'open-letter-acj-moud-051021' },
  ],
  [
    'https://www.documentcloud.org/documents/2702333-Appropriate-and-Responsible-Practices-for/',
    'document',
    { documentId: '2702333', slug: 'Appropriate-and-Responsible-Practices-for' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://embed.documentcloud.org/projects/2345-jail-records/',
  'https://www.documentcloud.org/projects/2345-jail-records.js',
  'https://embed.documentcloud.org/documents/abc-3694123-Feedback-on-the-Nakshe-Portal/',
  'https://embed.documentcloud.org/documents/3694123/',
  'https://www.documentcloud.org/documents/409020.js',
  'https://www.documentcloud.org/documents/2702333-Appropriate-and-Responsible-Practices-for.pdf',
  'https://embed.documentcloud.org/documents/28200073/pages/1/extra/',
  'https://embed.documentcloud.org/embed/dc-resize.js',
  'https://evil.test/documents/2702333-Appropriate-and-Responsible-Practices-for.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.documentcloud.org/documents/1001187-thomas-deon-charging-papers.html#document/p1',
    'https://embed.documentcloud.org/documents/1001187-thomas-deon-charging-papers/#document/p1',
  ],
  [
    'https://www.documentcloud.org/documents/2690873-WA-AG-Documents-20151024.html#document/p33/a271811',
    'https://embed.documentcloud.org/documents/2690873-WA-AG-Documents-20151024/#document/p33/a271811',
  ],
  [
    'https://beta.documentcloud.org/documents/20424018-attorney-general-william-barr-resignation-letter?embed=1',
    'https://embed.documentcloud.org/documents/20424018-attorney-general-william-barr-resignation-letter/',
  ],
  [
    'https://embed.documentcloud.org/documents/3694123-Feedback-on-the-Nakshe-Portal/?embed=1',
    'https://embed.documentcloud.org/documents/3694123-Feedback-on-the-Nakshe-Portal/',
  ],
  [
    'https://embed.documentcloud.org/documents/28266454-june-2026-botm/?embed=1&embed=1&title=1&fullscreen=1&onlyshoworg=0&pdf=0&mode=document',
    'https://embed.documentcloud.org/documents/28266454-june-2026-botm/',
  ],
  [
    'https://www.documentcloud.org/documents/2702333-Appropriate-and-Responsible-Practices-for.html?embed=true&responsive=false&sidebar=false#?secret=irsNUNssDU',
    'https://embed.documentcloud.org/documents/2702333-Appropriate-and-Responsible-Practices-for/',
  ],
  [
    'http://www.documentcloud.org/documents/409020-udo-pc-review-august-14.js',
    'https://embed.documentcloud.org/documents/409020-udo-pc-review-august-14/',
  ],
  [
    'https://embed.documentcloud.org/documents/28200073/pages/1/?embed=1',
    'https://embed.documentcloud.org/documents/28200073/pages/1/',
  ],
  [
    'https://www.documentcloud.org/documents/2793355-BLS-Jobs-Release/annotations/287733.html?embed=true&maxheight=1000&maxwidth=771',
    'https://embed.documentcloud.org/documents/2793355/annotations/287733/',
  ],
]

describe('documentcloud', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(documentcloud, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(documentcloud.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(documentcloud, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(documentcloud, [value, key, params], true)
    })
  })
})
