import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { jimdo } from './jimdo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.jimdofree.com/rss/blog', { key: 'jimdo:blog' }],
  ['http://example.jimdofree.com/rss/blog', { key: 'jimdo:blog' }],
  ['https://example.jimdofree.com/rss/blog/news', { key: 'jimdo:blog-tag' }],
  ['https://example.jimdofree.com/rss/blog/caf%C3%A9', { key: 'jimdo:blog-tag' }],
]

const feedMainUrls = [
  'https://example.jimdofree.com/rss/blog',
  'https://example.jimdofree.com/rss/blog/news',
]

const feedLeftAloneUrls = [
  'http://example.jimdofree.com/rss/blog/',
  'https://example.jimdofree.com/blog/',
  'https://www.example.com/rss/blog',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.jimdofree.com/?tag=travel',
    'tag',
    { tag: 'travel', scheme: 'https', host: 'example.jimdofree.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://alice.jimdofree.com/',
  'https://example.jimdofree.com/rss/blog',
  'not-a-url',
]

describe('jimdo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = jimdo.feeds.readUrl(value)

      expect(jimdo.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page on a site subdomain', () => {
      const value = 'https://example.jimdofree.com/blog/'

      expect(jimdo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without the blog segment', () => {
      const value = 'https://example.jimdofree.com/rss'

      expect(jimdo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a tag feed', () => {
      const value = 'https://example.jimdofree.com/rss/blog/news/2024'

      expect(jimdo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.example.com/rss/blog'

      expect(jimdo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://jimdofree.com/rss/blog'

      expect(jimdo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.jimdofree.com/rss/blog'

      expect(jimdo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.jimdofree.com/rss/blog'

      expect(jimdo.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of the site a page is on', () => {
      const value = 'https://example.jimdofree.com/blog/'
      const expected = 'https://example.jimdofree.com/rss/blog'
      const pageFeeds = jimdo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://example.jimdofree.com/'
      const expected = 'http://example.jimdofree.com/rss/blog'
      const pageFeeds = jimdo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the blog feed of a site on a custom domain', () => {
      const value = 'https://www.example.com/blog/'
      const expected = 'https://www.example.com/rss/blog'
      const pageFeeds = jimdo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.jimdofree.com/?tag=news'
      const params = { tag: 'news' }
      const expected = 'https://example.jimdofree.com/rss/blog/news'
      const pageFeeds = jimdo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog-tag', { values: params })).toBe(expected)
    })

    it('should encode spaces and a non-ASCII letter in the tag', () => {
      const value = 'https://example.jimdofree.com/'
      const params = { tag: 'café au lait' }
      const expected = 'https://example.jimdofree.com/rss/blog/caf%C3%A9%20au%20lait'
      const pageFeeds = jimdo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog-tag', { values: params })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://example.jimdofree.com/'
      const params = {}
      const pageFeeds = jimdo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog-tag', { values: params })).toBeUndefined()
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(jimdo.feeds.getFeedUrl('blog')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it("should write an http feed on Jimdo's domain over https", () => {
      const value = 'http://example.jimdofree.com/rss/blog'
      const expected = 'https://example.jimdofree.com/rss/blog'

      expect(getMainFeedUrl(value, [jimdo])).toBe(expected)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = jimdo.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [jimdo])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [jimdo])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = jimdo.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(jimdo.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.jimdofree.com/?Tag=travel'
      const page = jimdo.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
