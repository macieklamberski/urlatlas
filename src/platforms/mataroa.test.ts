import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { mataroa } from './mataroa.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.mataroa.blog/rss/', { key: 'mataroa:blog' }],
  ['http://alice.mataroa.blog/rss/', { key: 'mataroa:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.mataroa.blog/rss', { key: 'mataroa:blog' }],
  ['http://alice.mataroa.blog/rss', { key: 'mataroa:blog' }],
]

const feedMainUrls = ['https://alice.mataroa.blog/rss/', 'http://alice.mataroa.blog/rss/']

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.mataroa.blog/rss', 'https://alice.mataroa.blog/rss/'],
  ['http://alice.mataroa.blog/rss', 'http://alice.mataroa.blog/rss/'],
]

const feedLeftAloneUrls = [
  'https://alice.mataroa.blog/blog/hello-world/',
  'https://example.com/rss/',
]

const pageCases: Array<PageCase> = [
  ['https://alice.mataroa.blog/', 'blog', { host: 'alice.mataroa.blog', scheme: 'https' }],
  [
    'https://alice.mataroa.blog/2024/01/post',
    'blog',
    { host: 'alice.mataroa.blog', scheme: 'https' },
  ],
  ['http://alice.mataroa.blog/', 'blog', { host: 'alice.mataroa.blog', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.mataroa.blog/',
  'https://mataroa.blog/',
  'https://www.mataroa.blog/',
  'https://a.b.mataroa.blog/',
  'https://example.com/',
  'not-a-url',
]

describe('mataroa', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = mataroa.feeds.readUrl(value)

      expect(mataroa.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.mataroa.blog/'

      expect(mataroa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.mataroa.blog/blog/hello-world/'

      expect(mataroa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path two segments deep', () => {
      const value = 'https://alice.mataroa.blog/blog/rss/'

      expect(mataroa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://mataroa.blog/rss/'

      expect(mataroa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.mataroa.blog/rss/'

      expect(mataroa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.mataroa.blog/rss/'

      expect(mataroa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss/'

      expect(mataroa.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(mataroa.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of the blog a post page is on', () => {
      const value = 'https://alice.mataroa.blog/blog/hello-world/'
      const expected = 'https://alice.mataroa.blog/rss/'
      const pageFeeds = mataroa.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.mataroa.blog/'
      const expected = 'http://alice.mataroa.blog/rss/'
      const pageFeeds = mataroa.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(mataroa.feeds.getFeedUrl('blog')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(mataroa.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = mataroa.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [mataroa])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [mataroa])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = mataroa.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [mataroa])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [mataroa])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = mataroa.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(mataroa.pages.readUrl(value)).toBeUndefined()
    })
  })
})
