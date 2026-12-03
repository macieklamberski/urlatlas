import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { eklablog } from './eklablog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.eklablog.com/rss', { key: 'eklablog:posts' }],
  ['http://alice.eklablog.com/rss', { key: 'eklablog:posts' }],
  ['https://alice.eklablog.com/rss/comments', { key: 'eklablog:comments' }],
  ['http://alice.eklablog.com/rss/comments', { key: 'eklablog:comments' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.eklablog.com/rss/', { key: 'eklablog:posts' }],
]

const feedMainUrls = [
  'https://alice.eklablog.com/rss',
  'http://alice.eklablog.com/rss',
  'https://alice.eklablog.com/rss/comments',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.eklablog.com/rss/', 'https://alice.eklablog.com/rss'],
]

const feedLeftAloneUrls = [
  'https://alice.kazeo.com/rss',
  'https://alice.eklablog.com/critique-en-serie-a129920826',
]

const pageCases: Array<PageCase> = [
  [
    'https://alice.eklablog.com/',
    'blog',
    { blog: 'alice', domain: 'eklablog.com', scheme: 'https' },
  ],
  [
    'https://alice.eklablog.com/critique-en-serie-a129920826',
    'blog',
    {
      blog: 'alice',
      domain: 'eklablog.com',
      scheme: 'https',
    },
  ],
  ['http://alice.eklablog.com/', 'blog', { blog: 'alice', domain: 'eklablog.com', scheme: 'http' }],
  ['https://eklablog.com/', 'platform', { host: 'eklablog.com', scheme: 'https' }],
  ['https://www.eklablog.com/', 'platform', { host: 'www.eklablog.com', scheme: 'https' }],
  ['https://connect.eklablog.com/fr/login', 'connect', { scheme: 'https' }],
  ['https://connect.eklablog.com/ping/123456/isConnected', 'connect', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://alice.kazeo.com/',
  'https://example.com/',
  'not-a-url',
]

describe('eklablog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = eklablog.feeds.readUrl(value)

      expect(eklablog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.eklablog.com/critique-en-serie-a129920826'

      expect(eklablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path below the posts feed', () => {
      const value = 'https://alice.eklablog.com/rss/articles'

      expect(eklablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on an Eklablog domain off the list', () => {
      const value = 'https://alice.kazeo.com/rss'

      expect(eklablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://eklablog.com/rss'

      expect(eklablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.eklablog.com/rss'

      expect(eklablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.eklablog.com/rss'

      expect(eklablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.example.com/rss'

      expect(eklablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(eklablog.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://alice.eklablog.com/critique-en-serie-a129920826'
      const expected = 'https://alice.eklablog.com/rss'
      const pageFeeds = eklablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the comments feed of the blog a page is on', () => {
      const value = 'https://alice.eklablog.com/'
      const expected = 'https://alice.eklablog.com/rss/comments'
      const pageFeeds = eklablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.eklablog.com/'
      const expected = 'http://alice.eklablog.com/rss'
      const pageFeeds = eklablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a blog on an Eklablog domain off the list', () => {
      const value = 'https://alice.kazeo.com/critique-en-serie-a129920826'
      const expected = 'https://alice.kazeo.com/rss'
      const pageFeeds = eklablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the comments feed of a blog on an Eklablog domain off the list', () => {
      const value = 'https://alice.kazeo.com/'
      const expected = 'https://alice.kazeo.com/rss/comments'
      const pageFeeds = eklablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should build the posts feed of a blog on a custom domain', () => {
      const value = 'https://www.example.com/'
      const expected = 'https://www.example.com/rss'
      const pageFeeds = eklablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(eklablog.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = eklablog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [eklablog])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [eklablog])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = eklablog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [eklablog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.alice.eklablog.com/rss'
      const expected = 'http://alice.eklablog.com/rss'

      expect(getMainFeedUrl(value, [eklablog])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [eklablog])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = eklablog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(eklablog.pages.readUrl(value)).toBeUndefined()
    })
  })
})
