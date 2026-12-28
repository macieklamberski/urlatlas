import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { libsyn } from './libsyn.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.libsyn.com/12345/rss', { key: 'libsyn:podcast' }],
  ['http://feeds.libsyn.com/12345/rss', { key: 'libsyn:podcast' }],
  ['https://feeds.libsyn.com/12345', { key: 'libsyn:podcast' }],
  ['https://feeds.libsyn.com/12345/last100', { key: 'libsyn:podcast' }],
  ['https://feeds.libsyn.com/103520/playerfm', { key: 'libsyn:podcast' }],
  ['https://rss.libsyn.com/shows/12345/destinations/67890.xml', { key: 'libsyn:podcast' }],
  ['https://sites.libsyn.com/12345/rss', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss', { key: 'libsyn:podcast' }],
  ['http://alice.libsyn.com/rss', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/last150', { key: 'libsyn:podcast' }],
  ['http://alice.libsyn.com/rss/last150', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/category/Example+Category', { key: 'libsyn:category' }],
  ['https://sites.libsyn.com/12345/rss/category/example_category', { key: 'libsyn:category' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.libsyn.com/12345/', { key: 'libsyn:podcast' }],
  ['https://sites.libsyn.com/12345/rss/', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/', { key: 'libsyn:podcast' }],
  ['https://alice.libsyn.com/rss/category/Example+Category/', { key: 'libsyn:category' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds.libsyn.com/12345', 'https://feeds.libsyn.com/12345/rss'],
  ['http://feeds.libsyn.com/12345/rss', 'http://feeds.libsyn.com/12345/rss'],
  [
    'http://rss.libsyn.com/shows/12345/destinations/67890.xml',
    'http://rss.libsyn.com/shows/12345/destinations/67890.xml',
  ],
]

const builtFeedUrls = [
  'https://rss.libsyn.com/shows/45546/destinations/149503.xml',
  'https://feeds.libsyn.com/103520/last10',
  'https://thefeed.libsyn.com/rss/last5',
]

describe('libsyn', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(libsyn, [value, expected], false)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page on the sites host', () => {
      const value = 'https://sites.libsyn.com/12345'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a named destination', () => {
      const value = 'https://feeds.libsyn.com/12345/playerfm/example'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the category path without a category', () => {
      const value = 'https://alice.libsyn.com/rss/category'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.alice.libsyn.com/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://libsyn.com/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.libsyn.com/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a show id that is not digits', () => {
      const value = 'https://feeds.libsyn.com/my-show/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the feeds host without a show id', () => {
      const value = 'https://feeds.libsyn.com/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a sites host feed of a show id that is not digits', () => {
      const value = 'https://sites.libsyn.com/my-show/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file on the feeds host', () => {
      const value = 'https://feeds.libsyn.com/robots.txt'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the rss host without a show id', () => {
      const value = 'https://rss.libsyn.com/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the sites host without a show id', () => {
      const value = 'https://sites.libsyn.com/rss'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed path on the feeds host', () => {
      const value = 'https://feeds.libsyn.com/rss/category/example_category'

      expect(libsyn.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(libsyn, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = libsyn.readUrl(value)
      const built = feed && libsyn.getFeedUrl(feed.key, { values: feed.values })

      expect(built).toBe(value)
    })

    it('should build the podcast feed of a show id', () => {
      const value = { showId: '12345' }
      const expected = 'https://feeds.libsyn.com/12345/rss'

      expect(libsyn.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the podcast feed of a named destination', () => {
      const value = {
        showId: '103520',
        destination: 'playerfm',
      }
      const expected = 'https://feeds.libsyn.com/103520/playerfm'

      expect(libsyn.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the podcast feed on the host of a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'
      const expected = 'https://alice.libsyn.com/rss'
      const pageFeeds = libsyn.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of an http podcast page', () => {
      const value = 'http://alice.libsyn.com/website'
      const expected = 'http://alice.libsyn.com/rss'
      const pageFeeds = libsyn.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the feed of a show id from a sites host page', () => {
      const value = 'https://sites.libsyn.com/12345/example-episode'
      const params = { showId: '12345' }
      const expected = 'https://feeds.libsyn.com/12345/rss'
      const pageFeeds = libsyn.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should build the category feed on the host of a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'
      const params = { category: 'example_category' }
      const expected = 'https://alice.libsyn.com/rss/category/example_category'
      const pageFeeds = libsyn.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params })).toBe(expected)
    })

    it('should build the category feed of a show id on the sites host', () => {
      const value = {
        showId: '12345',
        category: 'example_category',
      }
      const expected = 'https://sites.libsyn.com/12345/rss/category/example_category'

      expect(libsyn.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a show id that is not digits', () => {
      const value = { showId: 'my-show' }

      expect(libsyn.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed on the feeds host without a show id', () => {
      const value = 'https://feeds.libsyn.com/12345'
      const pageFeeds = libsyn.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed of a show id with and without the feed path', () => {
      const value = { showId: '12345' }
      const expected: FeedSpellings = {
        uri: ['https://feeds.libsyn.com/12345/rss', 'https://feeds.libsyn.com/12345'],
        hint: { key: 'libsyn:podcast' },
      }

      expect(libsyn.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should return the one podcast feed of a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'
      const expected: FeedEntry = {
        uri: 'https://alice.libsyn.com/rss',
        hint: { key: 'libsyn:podcast' },
      }
      const pageFeeds = libsyn.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(libsyn, [value, expected], false)
    })

    it('should write a show feed without the feed path and with a trailing slash as its main URL', () => {
      const value = 'https://feeds.libsyn.com/12345/'
      const expected = 'https://feeds.libsyn.com/12345/rss'

      expect(libsyn.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a podcast feed on its own host, which names no show id', () => {
      const value = 'https://alice.libsyn.com/rss'

      expect(libsyn.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a podcast feed on its own host over http', () => {
      const value = 'http://alice.libsyn.com/rss'

      expect(libsyn.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep the feed of a named destination', () => {
      const value = 'https://feeds.libsyn.com/101961/droppingbombs'

      expect(libsyn.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a show feed on the sites host', () => {
      const value = 'https://sites.libsyn.com/12345/rss'

      expect(libsyn.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://alice.libsyn.com/website'

      expect(libsyn.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a show id that is not digits', () => {
      const value = 'https://feeds.libsyn.com/my-show'

      expect(libsyn.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
