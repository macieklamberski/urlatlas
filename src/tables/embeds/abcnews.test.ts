import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { abcnews } from './abcnews.js'

const embedCases: Array<EmbedCase> = [
  ['https://abcnews.com/video/embed?id=39415146', 'video', { id: '39415146' }],
  [
    'https://abcnews.go.com/video/embed?id=43622203',
    'video',
    { scheme: 'https', host: 'abcnews.go.com', id: '43622203' },
  ],
  [
    'http://abcnews.go.com/video/embed?id=39415146',
    'video',
    { scheme: 'http', host: 'abcnews.go.com', id: '39415146' },
  ],
  [
    'https://abcnews.com/video/42185662',
    'video',
    { scheme: 'https', host: 'abcnews.com', id: '42185662' },
  ],
  [
    'https://abcnews.go.com/Health/video/cdc-warns-superbug-39415146',
    'video',
    {
      scheme: 'https',
      host: 'abcnews.go.com',
      section: 'Health',
      slug: 'cdc-warns-superbug',
      id: '39415146',
    },
  ],
  [
    'https://www.goodmorningamerica.com/video/embed/82130989',
    'video',
    { scheme: 'https', id: '82130989' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://abcnews.com/video/embed/?id=39415146', 'video', { id: '39415146' }],
  ['https://abcnews.com/VIDEO/EMBED?id=39415146', 'video', { id: '39415146' }],
  ['https://abcnews.com/video/embed?ID=39415146', 'video', { id: '39415146' }],
  ['https://www.abcnews.com/video/embed?id=39415146', 'video', { id: '39415146' }],
  [
    'https://abcnews.com/video/39415146/',
    'video',
    { scheme: 'https', host: 'abcnews.com', id: '39415146' },
  ],
  [
    'https://goodmorningamerica.com/video/embed/80073758',
    'video',
    { scheme: 'https', id: '80073758' },
  ],
  [
    'https://www.goodmorningamerica.com/video/82130989',
    'video',
    { scheme: 'https', host: 'www.goodmorningamerica.com', id: '82130989' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://abcnews.go.com/video/embed',
  'https://abcnews.com/video/embed?id=39415146a',
  'https://abcnews.com/video/embed/39415146',
  'https://www.goodmorningamerica.com/video/embed/82130989a',
  'https://abcnews.go.com/archive/video/embed?id=39415146',
  'https://abcnews.go.com/video/embed/clip?id=39415146',
  'http://abcnews.go.com/assets/player/walt2.6/flash/SFP_Walt_2_65.swf',
  'https://abc.go.com/embed?id=VDKA0_dc1yn7tn',
  'https://s.abcnews.com/images/Health/160527_wn_besser_16x9_992.jpg',
  'https://evil.test/video/embed?id=43622203',
  'https://abcnews.com.evil.test/video/embed?id=43622203',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://abcnews.go.com/video/embed?id=42185662&autoplay=true&utm_source=feed',
    'https://abcnews.com/video/embed?id=42185662',
  ],
  ['http://abcnews.go.com/video/embed?id=39415146', 'https://abcnews.com/video/embed?id=39415146'],
  ['https://abcnews.com/video/43622203', 'https://abcnews.com/video/embed?id=43622203'],
  [
    'https://abcnews.go.com/Health/video/cdc-warns-superbug-39415146',
    'https://abcnews.com/video/embed?id=39415146',
  ],
  [
    'https://www.goodmorningamerica.com/video/embed/82130989',
    'https://abcnews.com/video/embed?id=82130989',
  ],
  [
    'https://www.goodmorningamerica.com/video/embed/80073758',
    'https://abcnews.com/video/embed?id=80073758',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://abcnews.com/VIDEO/EMBED?id=39415146', 'https://abcnews.com/video/embed?id=39415146'],
  ['https://abcnews.com/video/embed?ID=39415146', 'https://abcnews.com/video/embed?id=39415146'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://abcnews.com/video/embed?id=39415146', 'https://abcnews.com/video/39415146'],
  ['https://www.goodmorningamerica.com/video/embed/82130989', 'https://abcnews.com/video/82130989'],
]

describe('abcnews', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(abcnews, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(abcnews.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(abcnews, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(abcnews.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(abcnews, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(abcnews, [value, expected], true)
    })
  })
})
