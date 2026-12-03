import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { weebly } from './weebly.js'

const feedClaimUrls = [
  'https://example.weebly.com/1/feed',
  'http://alice.weebly.com/5/feed',
  'https://example.weebly.com/wish-you-were-here/feed',
  'https://dave.weebly.com/blog/feed',
]

const feedMainUrls = [
  'https://example.weebly.com/1/feed',
  'http://alice.weebly.com/5/feed',
  'https://dave.weebly.com/blog/feed',
]

const feedLeftAloneUrls = [
  'https://example.weebly.com/wish-you-were-here',
  'https://example.com/1/feed',
]

const pageCases: Array<PageCase> = [
  [
    'https://mysite.weebly.com/about.html',
    'page',
    { host: 'mysite.weebly.com', page: 'about', scheme: 'https' },
  ],
  [
    'https://mysite.weebly.com/about.php',
    'blog',
    { host: 'mysite.weebly.com', page: 'about', extension: 'php', scheme: 'https' },
  ],
  [
    'https://example.weebly.com/articles',
    'page',
    { host: 'example.weebly.com', page: 'articles', scheme: 'https' },
  ],
  [
    'https://example.weebly.com/favicon.ico',
    'blog',
    { host: 'example.weebly.com', page: 'favicon', extension: 'ico', scheme: 'https' },
  ],
  ['https://example.weebly.com/blog', 'blog', { host: 'example.weebly.com', scheme: 'https' }],
  ['https://example.weebly.com/', 'home', { host: 'example.weebly.com', scheme: 'https' }],
  ['https://example.weebly.com', 'home', { host: 'example.weebly.com', scheme: 'https' }],
  [
    'https://example.weebly.com/1/feed',
    'blog',
    { host: 'example.weebly.com', page: '1', scheme: 'https' },
  ],
  ['http://alice.weebly.com/5', 'page', { host: 'alice.weebly.com', page: '5', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://mysite.weebly.com/About.HTML',
    'page',
    { host: 'mysite.weebly.com', page: 'About', scheme: 'https' },
  ],
  [
    'https://example.weebly.com/Blog.html',
    'blog',
    { host: 'example.weebly.com', scheme: 'https', extension: 'html' },
  ],
  ['https://example.weebly.com/Blog', 'blog', { host: 'example.weebly.com', scheme: 'https' }],
  ['https://example.weebly.com/BLOG/feed', 'blog', { host: 'example.weebly.com', scheme: 'https' }],
  [
    'https://example.weebly.com/articles/',
    'page',
    { host: 'example.weebly.com', page: 'articles', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.weebly.com',
  'https://weebly.com',
  'https://www.weebly.com',
  'https://example.com',
  'not-a-url',
]

describe('weebly', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the blog hint of %s', (value) => {
      const exactRead = weebly.feeds.readUrl(value)

      const expected = { key: 'weebly:blog' }

      expect(weebly.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://example.weebly.com/wish-you-were-here'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the root', () => {
      const value = 'https://example.weebly.com/'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with no page above it', () => {
      const value = 'https://example.weebly.com/feed'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed two segments deep', () => {
      const value = 'https://example.weebly.com/blog/archives/feed'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.weebly.com/1/feed'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://weebly.com/1/feed'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.weebly.com/1/feed'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/1/feed'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed with its route in another letter case', () => {
      const value = 'https://example.weebly.com/1/FEED'

      expect(weebly.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the default blog page of a site', () => {
      const value = 'https://example.weebly.com/'
      const params = { page: 'blog' }
      const expected = 'https://example.weebly.com/blog/feed'
      const pageFeeds = weebly.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://alice.weebly.com/5'
      const params = { page: '5' }
      const expected = 'http://alice.weebly.com/5/feed'
      const pageFeeds = weebly.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should encode a space in the page slug', () => {
      const value = 'https://example.weebly.com/'
      const params = { page: 'wish you were here' }
      const expected = 'https://example.weebly.com/wish%20you%20were%20here/feed'
      const pageFeeds = weebly.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the feed of the default blog without a page slug', () => {
      const value = 'https://example.weebly.com/'
      const params = {}
      const expected = 'https://example.weebly.com/blog/feed'
      const pageFeeds = weebly.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should return undefined for the blog feed without a site', () => {
      const value = { page: 'blog' }

      expect(weebly.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = weebly.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [weebly])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [weebly])).toBeUndefined()
    })

    it('should drop www in front of a site under http', () => {
      const value = 'http://www.example.weebly.com/1/feed'
      const expected = 'http://example.weebly.com/1/feed'

      expect(getMainFeedUrl(value, [weebly])).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = weebly.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(weebly.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = weebly.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
