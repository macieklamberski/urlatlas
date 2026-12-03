import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { geoblog } from './geoblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.geoblog.pl/podroz/rss/12345.xml', { key: 'geoblog:trip' }],
  ['https://alice.geoblog.pl/podroz/rss/12345.xml', { key: 'geoblog:trip' }],
]

const feedMainUrls = [
  'http://alice.geoblog.pl/podroz/rss/12345.xml',
  'https://alice.geoblog.pl/podroz/rss/12345.xml',
]

const feedLeftAloneUrls = [
  'http://alice.geoblog.pl/podroz/12345/majorka-2024',
  'https://example.com/podroz/rss/12345.xml',
]

const pageCases: Array<PageCase> = [
  [
    'http://alice.geoblog.pl/podroz/12345/majorka-2024',
    'trip',
    { host: 'alice.geoblog.pl', tripId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.geoblog.pl/podroz/12345',
    'trip',
    { host: 'alice.geoblog.pl', tripId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.geoblog.pl/wpis/67890/na-plazy',
    'entry',
    { host: 'alice.geoblog.pl', entryId: '67890', scheme: 'http' },
  ],
  [
    'https://alice.geoblog.pl/podroz/12345/majorka-2024',
    'trip',
    { host: 'alice.geoblog.pl', tripId: '12345', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'http://www.alice.geoblog.pl/podroz/12345/majorka-2024',
  'http://alice.geoblog.pl/',
  'http://alice.geoblog.pl/podroze',
  'http://alice.geoblog.pl/podroz/rss/12345.xml',
  'http://alice.geoblog.pl/podroz/kml/12345.kml',
  'http://alice.geoblog.pl/wpis/na-plazy',
  'http://www.geoblog.pl/podroz/12345/majorka-2024',
  'http://geoblog.pl/podroz/12345/majorka-2024',
  'https://example.com/podroz/12345/majorka-2024',
  'https://example.com/podroz/12345/x',
  'not-a-url',
]

describe('geoblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = geoblog.feeds.readUrl(value)

      expect(geoblog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a trip page', () => {
      const value = 'http://alice.geoblog.pl/podroz/12345/majorka-2024'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a trip map', () => {
      const value = 'http://alice.geoblog.pl/podroz/kml/12345.kml'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a trip feed path without its extension', () => {
      const value = 'http://alice.geoblog.pl/podroz/rss/12345'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'http://www.geoblog.pl/podroz/rss/12345.xml'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'http://geoblog.pl/podroz/rss/12345.xml'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'http://blog.alice.geoblog.pl/podroz/rss/12345.xml'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/podroz/rss/12345.xml'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the trip id', () => {
      const value = 'http://alice.geoblog.pl/podroz/rss/majorka.xml'

      expect(geoblog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a trip on the host of its page', () => {
      const value = 'http://alice.geoblog.pl/podroz/12345/majorka-2024'
      const params = { tripId: '12345' }
      const expected = 'http://alice.geoblog.pl/podroz/rss/12345.xml'
      const pageFeeds = geoblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('trip', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an https page', () => {
      const value = 'https://alice.geoblog.pl/'
      const params = { tripId: '12345' }
      const expected = 'https://alice.geoblog.pl/podroz/rss/12345.xml'
      const pageFeeds = geoblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('trip', { values: params })).toBe(expected)
    })

    it('should return undefined for the trip feed of a word in place of the trip id', () => {
      const value = 'http://alice.geoblog.pl/'
      const params = { tripId: 'majorka' }
      const pageFeeds = geoblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('trip', { values: params })).toBeUndefined()
    })

    it('should return undefined for the trip feed without a trip id', () => {
      const value = 'http://alice.geoblog.pl/'
      const params = {}
      const pageFeeds = geoblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('trip', { values: params })).toBeUndefined()
    })

    it('should return undefined for the trip feed without a page', () => {
      const value = { tripId: '12345' }

      expect(geoblog.feeds.getFeedUrl('trip', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = geoblog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [geoblog])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [geoblog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = geoblog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(geoblog.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'http://alice.geoblog.pl/Podroz/12345'
      const page = geoblog.pages.readUrl(value)

      expect(page?.key).toBe('trip')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
