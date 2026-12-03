import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { canalblog } from './canalblog.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.canalblog.com/rss', { key: 'canalblog:posts' }],
  ['http://alice.canalblog.com/rss', { key: 'canalblog:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.canalblog.com/rss/', { key: 'canalblog:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.canalblog.com/rss/', 'https://alice.canalblog.com/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://alice.canalblog.com/', 'blog', { host: 'alice.canalblog.com', scheme: 'https' }],
  [
    'https://alice.canalblog.com/archives/2024/05/19/12345678.html',
    'blog',
    { host: 'alice.canalblog.com', scheme: 'https' },
  ],
  ['http://alice.canalblog.com/', 'blog', { host: 'alice.canalblog.com', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.canalblog.com/',
  'https://www.canalblog.com/',
  'https://canalblog.com/',
  'https://example.com/',
  'not-a-url',
]

describe('canalblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = canalblog.feeds.readUrl(value)

      expect(canalblog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.canalblog.com/archives/2024/05/19/12345678.html'

      expect(canalblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the feed', () => {
      const value = 'https://alice.canalblog.com/rss/extra'

      expect(canalblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.canalblog.com/rss'

      expect(canalblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex', () => {
      const value = 'https://canalblog.com/rss'

      expect(canalblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on a nested subdomain', () => {
      const value = 'https://a.alice.canalblog.com/rss'

      expect(canalblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on another host', () => {
      const value = 'https://example.com/rss'

      expect(canalblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(canalblog.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = 'https://alice.canalblog.com/archives/2024/05/19/12345678.html'
      const expected = 'https://alice.canalblog.com/rss'
      const pageFeeds = canalblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.canalblog.com/'
      const expected = 'http://alice.canalblog.com/rss'
      const pageFeeds = canalblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined without the page of a blog', () => {
      const value = 'posts'

      expect(canalblog.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://alice.canalblog.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.canalblog.com/rss',
        hint: { key: 'canalblog:posts' },
      }
      const pageFeeds = canalblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = canalblog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [canalblog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed over https', () => {
      const value = 'https://alice.canalblog.com/rss'

      expect(getMainFeedUrl(value, [canalblog])).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.canalblog.com/rss'

      expect(getMainFeedUrl(value, [canalblog])).toBe(value)
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'http://www.canalblog.com/rss'

      expect(getMainFeedUrl(value, [canalblog])).toBeUndefined()
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.alice.canalblog.com/rss'
      const expected = 'http://alice.canalblog.com/rss'

      expect(getMainFeedUrl(value, [canalblog])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [canalblog])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = canalblog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(canalblog.pages.readUrl(value)).toBeUndefined()
    })
  })
})
