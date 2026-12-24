import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { imdb } from './imdb.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.imdb.com/video/embed/vi3012802841/', 'video', { id: 'vi3012802841' }],
  [
    'https://www.imdb.com/videoembed/vi2742270233',
    'video',
    { scheme: 'https', host: 'www.imdb.com', id: 'vi2742270233' },
  ],
  [
    'http://www.imdb.com/video/imdb/vi3012802841/imdb/embed?autoplay=false&width=480',
    'video',
    { scheme: 'http', host: 'www.imdb.com', source: 'imdb', id: 'vi3012802841' },
  ],
  [
    'https://www.imdb.com/video/wab/vi3494577433/imdb/embed?autoplay=false',
    'video',
    { scheme: 'https', host: 'www.imdb.com', source: 'wab', id: 'vi3494577433' },
  ],
  [
    'https://www.imdb.com/videoembed/VI22062873_x',
    'video',
    { scheme: 'https', host: 'www.imdb.com', id: 'VI22062873_x' },
  ],
  ['https://www.imdb.com/video/vi3540238361/', 'video', { id: 'vi3540238361' }],
  [
    'https://www.imdb.com/video/screenplay/vi734511385/',
    'video',
    { scheme: 'https', host: 'www.imdb.com', source: 'screenplay', id: 'vi734511385' },
  ],
  [
    'https://m.imdb.com/video/embed/vi276938009/',
    'video',
    { scheme: 'https', host: 'm.imdb.com', id: 'vi276938009' },
  ],
  [
    'https://m.imdb.com/video/imdb/vi2485890841/',
    'video',
    { scheme: 'https', host: 'm.imdb.com', source: 'imdb', id: 'vi2485890841' },
  ],
  ['https://m.imdb.com/video/vi1029505561/', 'video', { id: 'vi1029505561' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.imdb.com/video/embed/vi3012802841', 'video', { id: 'vi3012802841' }],
  ['https://imdb.com/video/embed/vi3012802841/', 'video', { id: 'vi3012802841' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.imdb.com/title/tt5013056',
  'https://www.imdb.com/x/embed/vi3012802841/',
  'https://www.imdb.com/x/imdb/vi3012802841/imdb/embed',
  'https://www.imdb.com/video/imdb/vi3012802841/x/embed',
  'https://www.imdb.com/video/imdb/vi3012802841/imdb/x',
  'https://www.imdb.com/video/embed/vi3012802841/extra',
  'https://evil.test/videoembed/vi2742270233',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.imdb.com/videoembed/vi2742270233',
    'https://www.imdb.com/video/embed/vi2742270233/',
  ],
  [
    'http://www.imdb.com/video/imdb/vi3012802841/imdb/embed?autoplay=false&width=480',
    'https://www.imdb.com/video/embed/vi3012802841/',
  ],
  [
    'https://www.imdb.com/videoembed/VI22062873_x',
    'https://www.imdb.com/video/embed/VI22062873_x/',
  ],
  [
    'https://www.imdb.com/video/imdb/vi1124838937/?ref_=tt_pv_vi_aiv_1',
    'https://www.imdb.com/video/embed/vi1124838937/',
  ],
  ['https://m.imdb.com/video/vi1029505561/', 'https://www.imdb.com/video/embed/vi1029505561/'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.imdb.com/video/embed/vi3012802841',
    'https://www.imdb.com/video/embed/vi3012802841/',
  ],
  [
    'https://www.imdb.com/VideoEmbed/vi2742270233',
    'https://www.imdb.com/video/embed/vi2742270233/',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.imdb.com/video/embed/vi3012802841/', 'https://www.imdb.com/video/vi3012802841/'],
]

describe('imdb', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(imdb, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(imdb.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(imdb, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(imdb.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a video', () => {
    const value = { id: 'vi3012802841' }
    const expected = 'https://www.imdb.com/video/embed/vi3012802841/'

    expect(imdb.buildUrl('video', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(imdb, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(imdb, [value, expected], true)
    })
  })
})
