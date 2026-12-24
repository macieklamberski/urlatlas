import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { ccma } from './ccma.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.3cat.cat/3cat/video/6381486/embed/', 'video', { id: '6381486' }],
  [
    'http://ccma.cat/video/embed/5712873/',
    'video',
    { scheme: 'http', host: 'ccma.cat', id: '5712873' },
  ],
  [
    'https://ccma.cat/video/embed/super3/5787362/',
    'video',
    { scheme: 'https', host: 'ccma.cat', id: '5787362' },
  ],
  [
    'https://3cat.cat/video/embed/sx3/5787362/',
    'video',
    { scheme: 'https', host: '3cat.cat', id: '5787362' },
  ],
  [
    'https://3cat.cat/3cat/xavier-sala-i-martin/video/6381486/',
    'video',
    { scheme: 'https', host: '3cat.cat', slug: 'xavier-sala-i-martin', id: '6381486' },
  ],
  [
    'https://ccma.cat/tv3/alacarta/tim-i-la-banda/capitol-1/video/5787362/',
    'video',
    {
      scheme: 'https',
      host: 'ccma.cat',
      program: 'tim-i-la-banda',
      slug: 'capitol-1',
      id: '5787362',
    },
  ],
  [
    'https://ccma.cat/video/6381486/',
    'video',
    { scheme: 'https', host: 'ccma.cat', id: '6381486' },
  ],
  ['https://tv3.cat/videos/5787362', 'video', { scheme: 'https', host: 'tv3.cat', id: '5787362' }],
  ['https://www.3cat.cat/3cat/audio/859074/embed/', 'audio', { id: '859074' }],
  [
    'http://ccma.cat/audio/embed/859074/',
    'audio',
    { scheme: 'http', host: 'ccma.cat', id: '859074' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://3cat.cat/3cat/video/6381486/embed', 'video', { id: '6381486' }],
  [
    'http://www.ccma.cat/video/embed/5712873',
    'video',
    { scheme: 'http', host: 'ccma.cat', id: '5712873' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.3cat.cat/3cat/video/1234567/embed/amp/',
  'https://www.3cat.cat/x/3cat/video/1234567/embed/',
  'https://www.3cat.cat/3CAT/VIDEO/6381486/EMBED/',
  'https://www.ccma.cat/video/embed/1234567/amp/',
  'https://www.ccma.cat/programa/video/embed/1234567/',
  'https://www.ccma.cat/audio/embed/859074/amp/',
  'https://www.ccma.cat/programa/audio/embed/859074/',
  'https://www.tv3.cat/ria/players/3ac/evp/Main.swf',
  'https://www.tv3.cat/svp2/svp2.swf',
  'https://www.tv3.cat/directes/tv3',
  'https://evil.test/3cat/video/6381486/embed/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.3cat.cat/3cat/video/6381486/embed/?utm_source=twitter',
    'https://www.3cat.cat/3cat/video/6381486/embed/',
  ],
  [
    'https://ccma.cat/video/embed/super3/5787362/',
    'https://www.3cat.cat/3cat/video/5787362/embed/',
  ],
  [
    'https://ccma.cat/tv3/alacarta/tim-i-la-banda/capitol-1/video/5787362/',
    'https://www.3cat.cat/3cat/video/5787362/embed/',
  ],
  ['https://tv3.cat/videos/5787362', 'https://www.3cat.cat/3cat/video/5787362/embed/'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://www.ccma.cat/video/embed/5712873', 'https://www.3cat.cat/3cat/video/5712873/embed/'],
  ['http://www.ccma.cat/audio/embed/859074', 'https://www.3cat.cat/3cat/audio/859074/embed/'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.3cat.cat/3cat/video/6381486/embed/', 'https://www.ccma.cat/video/6381486/'],
]

describe('ccma', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(ccma, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(ccma.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ccma, [value, expected], false)
  })

  it('should build the embed of a video', () => {
    const value = { id: '6381486' }
    const expected = 'https://www.3cat.cat/3cat/video/6381486/embed/'

    expect(ccma.buildUrl('video', value)).toBe(expected)
  })

  it('should build the embed of an audio', () => {
    const value = { id: '859074' }
    const expected = 'https://www.3cat.cat/3cat/audio/859074/embed/'

    expect(ccma.buildUrl('audio', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(ccma.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(ccma, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ccma, [value, expected], true)
    })
  })
})
