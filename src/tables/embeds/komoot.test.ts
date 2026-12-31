import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { komoot } from './komoot.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.komoot.com/tour/727321743/embed', 'tour', { tourId: '727321743' }],
  [
    'https://www.komoot.com/de-de/tour/727321743/embed',
    'tour',
    { locale: 'de-de', tourId: '727321743' },
  ],
  [
    'https://www.komoot.com/tour/3055667226/embed?share_token=aFCLXUxhhEfqsWzhS25hO07CKF8AD7IEY8jdgcSp24c6iS2cR0',
    'tour',
    {
      tourId: '3055667226',
      share_token: 'aFCLXUxhhEfqsWzhS25hO07CKF8AD7IEY8jdgcSp24c6iS2cR0',
    },
  ],
  [
    'https://www.komoot.de/tour/727321743/embed',
    'tour',
    { scheme: 'https', host: 'www.komoot.de', tourId: '727321743' },
  ],
  [
    'https://en.komoot.de/tour/14022454/embed',
    'tour',
    { scheme: 'https', host: 'en.komoot.de', tourId: '14022454' },
  ],
  [
    'https://www.komoot.com/tour/727321743',
    'tour',
    { scheme: 'https', host: 'www.komoot.com', tourId: '727321743' },
  ],
  [
    'https://www.komoot.com/de-de/tour/727321743',
    'tour',
    { scheme: 'https', host: 'www.komoot.com', locale: 'de-de', tourId: '727321743' },
  ],
  [
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
    'collection',
    { collectionId: '3965053', slug: 'best-of-national-cycling-routes-of-estonian-islands' },
  ],
  [
    'https://www.komoot.com/de-de/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
    'collection',
    {
      locale: 'de-de',
      collectionId: '3965053',
      slug: 'best-of-national-cycling-routes-of-estonian-islands',
    },
  ],
  [
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands',
    'collection',
    {
      scheme: 'https',
      host: 'www.komoot.com',
      collectionId: '3965053',
      slug: 'best-of-national-cycling-routes-of-estonian-islands',
    },
  ],
  ['https://www.komoot.com/collection/3965053/embed', 'collection', { collectionId: '3965053' }],
  [
    'https://www.komoot.com/DE-DE/tour/727321743/embed',
    'tour',
    { locale: 'DE-DE', tourId: '727321743' },
  ],
  ['https://www.komoot.com/tour/latest/embed', 'tour', { tourId: 'latest' }],
  [
    'https://komoot.com/tour/727321743/embed',
    'tour',
    { scheme: 'https', host: 'komoot.com', tourId: '727321743' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.komoot.com/TOUR/727321743/EMBED', 'tour', { tourId: '727321743' }],
  ['https://www.komoot.com/tour/727321743/embed/', 'tour', { tourId: '727321743' }],
  ['https://www.komoot.com/collection/3965053/EMBED', 'collection', { collectionId: '3965053' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.komoot.com/',
  'https://www.komoot.com/xx-yy/tour/727321743/embed',
  'https://www.komoot.com/1de-de/tour/727321743/embed',
  'https://www.komoot.com/highlight/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
  'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/share',
  'https://evil.test/tour/727321743/embed',
  'https://komoot.com.evil.test/tour/727321743/embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.komoot.com/tour/178118403/embed?profile=1',
    'https://www.komoot.com/tour/178118403/embed',
  ],
  [
    'https://www.komoot.com/tour/3055667226/embed?share_token=aFCLXUxhhEfqsWzhS25hO07CKF8AD7IEY8jdgcSp24c6iS2cR0&hl=es&layout=gallery&gallery=1',
    'https://www.komoot.com/tour/3055667226/embed?share_token=aFCLXUxhhEfqsWzhS25hO07CKF8AD7IEY8jdgcSp24c6iS2cR0',
  ],
  [
    'https://www.komoot.com/de-de/tour/2011745032/embed?profile=1',
    'https://www.komoot.com/de-de/tour/2011745032/embed',
  ],
  ['http://www.komoot.de/tour/727321743/embed', 'https://www.komoot.com/tour/727321743/embed'],
  ['https://www.komoot.com/tour/727321743', 'https://www.komoot.com/tour/727321743/embed'],
  [
    'https://www.komoot.com/de-de/tour/727321743',
    'https://www.komoot.com/de-de/tour/727321743/embed',
  ],
  [
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed?layout=map',
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
  ],
  [
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands',
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://komoot.com/Tour/727321743/Embed/?profile=1',
    'https://www.komoot.com/tour/727321743/embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.komoot.com/tour/727321743/embed?profile=1',
    'https://www.komoot.com/tour/727321743',
  ],
  ['https://www.komoot.com/de-de/tour/727321743/embed', 'https://www.komoot.com/tour/727321743'],
  ['https://en.komoot.de/tour/14022454/embed', 'https://www.komoot.com/tour/14022454'],
  [
    'https://www.komoot.com/de-de/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands',
  ],
  [
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
    'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands',
  ],
]

const pagelessEmbedValues: Array<string> = [
  'https://www.komoot.com/tour/3055667226/embed?share_token=aFCLXUxhhEfqsWzhS25hO07CKF8AD7IEY8jdgcSp24c6iS2cR0',
  'https://www.komoot.com/de-de/tour/3055667226/embed?share_token=aFCLXUxhhEfqsWzhS25hO07CKF8AD7IEY8jdgcSp24c6iS2cR0',
]

describe('komoot', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(komoot, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(komoot.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(komoot, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(komoot.getPageUrl(value)).toBe(expected)
  })

  it('should build the page of a collection with a slug', () => {
    const value = {
      locale: 'de-de',
      collectionId: '3965053',
      slug: 'estonian-islands',
    }
    const expected = 'https://www.komoot.com/collection/3965053/estonian-islands'

    expect(komoot.buildPageUrl('collection', value)).toBe(expected)
  })

  it.each(pagelessEmbedValues)('should build no page for the private tour %s', (value) => {
    expect(komoot.getPageUrl(value)).toBeUndefined()
  })

  it('should build the collection player with its slug', () => {
    const values = {
      collectionId: '3965053',
      slug: 'best-of-national-cycling-routes-of-estonian-islands',
    }
    const expected =
      'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed'

    expect(komoot.buildUrl('collection', values)).toBe(expected)
  })

  it('should build the localized collection player with its slug', () => {
    const values = {
      locale: 'de-de',
      collectionId: '3965053',
      slug: 'best-of-national-cycling-routes-of-estonian-islands',
    }
    const expected =
      'https://www.komoot.com/de-de/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed'

    expect(komoot.buildUrl('collection', values)).toBe(expected)
  })

  it('should build the page of a collection beside its player', () => {
    const value =
      'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands'
    const values = komoot.readUrl(value)?.values
    const expected = [
      'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
      'https://www.komoot.com/collection/3965053/best-of-national-cycling-routes-of-estonian-islands',
    ]

    expect(komoot.buildUrls('collection', values)).toEqual(expected)
  })

  it('should build the localized page of a collection beside its player', () => {
    const value =
      'https://www.komoot.com/de-de/collection/3965053/best-of-national-cycling-routes-of-estonian-islands'
    const values = komoot.readUrl(value)?.values
    const expected = [
      'https://www.komoot.com/de-de/collection/3965053/best-of-national-cycling-routes-of-estonian-islands/embed',
      'https://www.komoot.com/de-de/collection/3965053/best-of-national-cycling-routes-of-estonian-islands',
    ]

    expect(komoot.buildUrls('collection', values)).toEqual(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(komoot, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(komoot, [value, expected], true)
    })
  })
})
