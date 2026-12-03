import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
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

const feedMainUrls = ['https://alice.tistory.com/rss', 'http://alice.tistory.com/rss']

const feedLeftAloneUrls = [
  'https://alice.tistory.com/123',
  'https://tistory.com/feed',
  'https://example.com/feed',
]

const pageCases: Array<PageCase> = [
  ['https://example.tistory.com/', 'blog', { host: 'example.tistory.com', scheme: 'https' }],
  ['https://alice.tistory.com', 'blog', { host: 'alice.tistory.com', scheme: 'https' }],
  ['https://alice.tistory.com/123', 'blog', { host: 'alice.tistory.com', scheme: 'https' }],
  ['http://alice.tistory.com/123', 'blog', { host: 'alice.tistory.com', scheme: 'http' }],
  ['https://alice.tistory.com/feed', 'blog', { host: 'alice.tistory.com', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://tistory.com/',
  'https://example.com/',
  'https://blog.example.tistory.com',
  'https://tistory.com',
  'https://www.tistory.com',
  'https://example.com',
  'not-a-url',
]

describe('tistory', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the blog hint of %s', (value) => {
      const exactRead = tistory.feeds.readUrl(value)

      const expected = { key: 'tistory:blog' }

      expect(tistory.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.tistory.com/123'

      expect(tistory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.tistory.com/'

      expect(tistory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a category', () => {
      const value = 'https://alice.tistory.com/category/rss'

      expect(tistory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://tistory.com/rss'

      expect(tistory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.tistory.com/rss'

      expect(tistory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.alice.tistory.com/rss'

      expect(tistory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(tistory.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the blog a post page is on', () => {
      const value = 'https://alice.tistory.com/123'
      const expected = 'https://alice.tistory.com/rss'
      const pageFeeds = tistory.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.tistory.com/123'
      const expected = 'http://alice.tistory.com/rss'
      const pageFeeds = tistory.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(tistory.feeds.getFeedUrl('blog')).toBeUndefined()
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
      const pageFeeds = tistory.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('blog')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = tistory.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [tistory])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = tistory.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [tistory])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [tistory])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [tistory])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = tistory.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(tistory.pages.readUrl(value)).toBeUndefined()
    })
  })
})
