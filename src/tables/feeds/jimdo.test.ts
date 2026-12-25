import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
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

describe('jimdo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(jimdo, [value, expected], false)
    })

    it('should build a feed back from its values on the domain it was read on', () => {
      const value = 'https://example.jimdoweb.com/rss/blog/news'
      const read = jimdo.readUrl(value)

      expect(read && jimdo.getFeedUrl('blog-tag', { values: read.values })).toBe(value)
    })

    it('should return undefined for a blog page on a site subdomain', () => {
      const value = 'https://example.jimdofree.com/blog/'

      expect(jimdo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without the blog segment', () => {
      const value = 'https://example.jimdofree.com/rss'

      expect(jimdo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a tag feed', () => {
      const value = 'https://example.jimdofree.com/rss/blog/news/2024'

      expect(jimdo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://www.example.com/rss/blog'

      expect(jimdo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://jimdofree.com/rss/blog'

      expect(jimdo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.jimdofree.com/rss/blog'

      expect(jimdo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.jimdofree.com/rss/blog'

      expect(jimdo.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of the site a page is on', () => {
      const value = 'https://example.jimdofree.com/blog/'
      const expected = 'https://example.jimdofree.com/rss/blog'
      const pageFeeds = jimdo.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the blog feed of a site on jimdoweb.com', () => {
      const value = 'https://example.jimdoweb.com/blog/'
      const expected = 'https://example.jimdoweb.com/rss/blog'
      const pageFeeds = jimdo.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://example.jimdofree.com/'
      const expected = 'http://example.jimdofree.com/rss/blog'
      const pageFeeds = jimdo.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the blog feed of a site on a custom domain', () => {
      const value = 'https://www.example.com/blog/'
      const expected = 'https://www.example.com/rss/blog'
      const pageFeeds = jimdo.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.jimdofree.com/?tag=news'
      const params = { tag: 'news' }
      const expected = 'https://example.jimdofree.com/rss/blog/news'
      const pageFeeds = jimdo.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog-tag', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it("should keep the scheme of an http feed on Jimdo's domain", () => {
      const value = 'http://example.jimdofree.com/rss/blog'
      const expected = 'http://example.jimdofree.com/rss/blog'

      expect(jimdo.getMainFeedUrl(value)).toBe(expected)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(jimdo.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
