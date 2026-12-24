import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { mediaccc } from './mediaccc.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
    'talk',
    { slug: 'why2025-23-tic-80-byte-jam' },
  ],
  [
    'https://media.ccc.de/v/MRMCD2014_-_6034_-__-_grossbaustelle_ber_-_201409051730_-_keynote_-_dodger/oembed',
    'talk',
    { slug: 'MRMCD2014_-_6034_-__-_grossbaustelle_ber_-_201409051730_-_keynote_-_dodger' },
  ],
  [
    'https://app.media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
    'talk',
    { scheme: 'https', host: 'app.media.ccc.de', slug: 'why2025-23-tic-80-byte-jam' },
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam',
    'talk',
    { scheme: 'https', host: 'media.ccc.de', slug: 'why2025-23-tic-80-byte-jam' },
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754',
    'talk',
    { slug: 'why2025-23-tic-80-byte-jam', t: '754' },
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754&l=deu&s=eng',
    'talk',
    { slug: 'why2025-23-tic-80-byte-jam', t: '754', options: 'l=deu&s=eng' },
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam#t=754',
    'talk',
    { scheme: 'https', host: 'media.ccc.de', slug: 'why2025-23-tic-80-byte-jam', t: '754' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed/',
    'talk',
    { slug: 'why2025-23-tic-80-byte-jam' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://media.ccc.de/c/38c3',
  'https://media.ccc.de/V/why2025-23-tic-80-byte-jam/OEMBED',
  'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed/extra',
  'https://media.ccc.de/x/v/why2025-23-tic-80-byte-jam/oembed',
  'https://cdn.media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  'https://evil.test/v/why2025-23-tic-80-byte-jam/oembed',
  'https://media.ccc.de.evil.test/v/why2025-23-tic-80-byte-jam/oembed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed?utm_source=feed',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754',
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754&l=deu&s=eng',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754&l=deu&s=eng',
  ],
  [
    'https://app.media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
  [
    'http://media.ccc.de/v/why2025-23-tic-80-byte-jam',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://app.media.ccc.de/v/why2025-23-tic-80-byte-jam/',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://media.ccc.de/v/38c3-going-long-sending-weird-signals-over-long-haul-optical-networks/oembed',
    'https://media.ccc.de/v/38c3-going-long-sending-weird-signals-over-long-haul-optical-networks',
  ],
]

describe('mediaccc', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(mediaccc, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(mediaccc.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(mediaccc, [value, expected], false)
  })

  it('should write the start of a talk into the fragment', () => {
    const value = {
      slug: 'why2025-23-tic-80-byte-jam',
      t: '754',
    }
    const expected = 'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754'

    expect(mediaccc.buildUrl('talk', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(mediaccc.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(mediaccc, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(mediaccc, [value, expected], true)
    })
  })
})
