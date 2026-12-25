import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectRead } from './cases.js'
import { jimdo } from './jimdo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.jimdofree.com/rss/blog', { key: 'jimdo:blog' }],
  ['http://example.jimdofree.com/rss/blog', { key: 'jimdo:blog' }],
  ['https://example.jimdofree.com/rss/blog/news', { key: 'jimdo:blog-tag' }],
  ['https://example.jimdofree.com/rss/blog/caf%C3%A9', { key: 'jimdo:blog-tag' }],
  ['https://example.jimdoweb.com/rss/blog', { key: 'jimdo:blog' }],
  ['https://example.jimdoweb.com/rss/blog/news', { key: 'jimdo:blog-tag' }],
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
]

describe('jimdo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(jimdo, [value, expected], false)
    })

    it('should build a feed back from its values on the domain it was read on', () => {
      const value = 'https://example.jimdoweb.com/rss/blog/news'
      const read = jimdo.feeds.readUrl(value)

      expect(read && jimdo.feeds.getFeedUrl('blog-tag', { values: read.values })).toBe(value)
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

    it('should build the blog feed of a site on jimdoweb.com', () => {
      const value = 'https://example.jimdoweb.com/blog/'
      const expected = 'https://example.jimdoweb.com/rss/blog'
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
  })

  describe('getMainFeedUrl', () => {
    it("should keep the scheme of an http feed on Jimdo's domain", () => {
      const value = 'http://example.jimdofree.com/rss/blog'
      const expected = 'http://example.jimdofree.com/rss/blog'

      expect(getMainFeedUrl(value, [jimdo])).toBe(expected)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [jimdo])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read the tag page of a site on jimdoweb.com', () => {
      const value = 'https://example.jimdoweb.com/?tag=travel'
      const page = jimdo.pages.readUrl(value)

      expect(page?.key).toBe('tag')
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(jimdo.pages, [value, key, params], false, { isAnyHost: true })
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
