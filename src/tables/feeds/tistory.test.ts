import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { tistory } from './tistory.js'

const feedClaimUrls = [
  'https://alice.tistory.com/rss',
  'http://alice.tistory.com/rss',
  'https://alice.tistory.com/feed',
  'https://alice.tistory.com/index.xml',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.tistory.com/feed', 'https://alice.tistory.com/rss'],
  ['http://alice.tistory.com/feed', 'http://alice.tistory.com/rss'],
  ['https://alice.tistory.com/index.xml', 'https://alice.tistory.com/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.tistory.com/rss/', 'https://alice.tistory.com/rss'],
]

const feedMainUrls = ['http://alice.tistory.com/rss']

const feedLeftAloneUrls = [
  'https://alice.tistory.com/123',
  'https://tistory.com/feed',
  'https://example.com/feed',
]

describe('tistory', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the blog hint of %s', (value) => {
      expectFeedHint(tistory, [value, { key: 'tistory:blog' }], false)
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.tistory.com/123'

      expect(tistory.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.tistory.com/'

      expect(tistory.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a category', () => {
      const value = 'https://alice.tistory.com/category/rss'

      expect(tistory.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://tistory.com/rss'

      expect(tistory.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.tistory.com/rss'

      expect(tistory.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.alice.tistory.com/rss'

      expect(tistory.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(tistory.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the blog a post page is on', () => {
      const value = 'https://alice.tistory.com/123'
      const expected = 'https://alice.tistory.com/rss'
      const pageFeeds = tistory.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.tistory.com/123'
      const expected = 'http://alice.tistory.com/rss'
      const pageFeeds = tistory.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the blog feed at /rss, /feed and /index.xml', () => {
      const value = 'https://alice.tistory.com/123'
      const expected: FeedSpellings = {
        uri: [
          'https://alice.tistory.com/rss',
          'https://alice.tistory.com/feed',
          'https://alice.tistory.com/index.xml',
        ],
        hint: { key: 'tistory:blog' },
      }
      const pageFeeds = tistory.forSite(value)

      expect(pageFeeds?.getFeedSpellings('blog')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(tistory, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(tistory, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(tistory.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(tistory, [value, expected], true)
      })
    })
  })
})
