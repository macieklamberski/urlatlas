import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { geoblog } from './geoblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.geoblog.pl/podroz/rss/12345.xml', { key: 'geoblog:trip' }],
  ['https://alice.geoblog.pl/podroz/rss/12345.xml', { key: 'geoblog:trip' }],
]

const feedMainUrls = ['http://alice.geoblog.pl/podroz/rss/12345.xml']

const feedLeftAloneUrls = [
  'http://alice.geoblog.pl/podroz/12345/majorka-2024',
  'https://example.com/podroz/rss/12345.xml',
]

describe('geoblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(geoblog, [value, expected], false)
    })

    it('should return undefined for a trip page', () => {
      const value = 'http://alice.geoblog.pl/podroz/12345/majorka-2024'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a trip map', () => {
      const value = 'http://alice.geoblog.pl/podroz/kml/12345.kml'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a trip feed path without its extension', () => {
      const value = 'http://alice.geoblog.pl/podroz/rss/12345'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'http://www.geoblog.pl/podroz/rss/12345.xml'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'http://geoblog.pl/podroz/rss/12345.xml'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'http://blog.alice.geoblog.pl/podroz/rss/12345.xml'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/podroz/rss/12345.xml'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the trip id', () => {
      const value = 'http://alice.geoblog.pl/podroz/rss/majorka.xml'

      expect(geoblog.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a trip on the host of its page', () => {
      const value = 'http://alice.geoblog.pl/podroz/12345/majorka-2024'
      const params = { tripId: '12345' }
      const expected = 'http://alice.geoblog.pl/podroz/rss/12345.xml'
      const pageFeeds = geoblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('trip', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an https page', () => {
      const value = 'https://alice.geoblog.pl/'
      const params = { tripId: '12345' }
      const expected = 'https://alice.geoblog.pl/podroz/rss/12345.xml'
      const pageFeeds = geoblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('trip', { values: params })).toBe(expected)
    })

    it('should return undefined for the trip feed of a word in place of the trip id', () => {
      const value = 'http://alice.geoblog.pl/'
      const params = { tripId: 'majorka' }
      const pageFeeds = geoblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('trip', { values: params })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(geoblog, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(geoblog.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
