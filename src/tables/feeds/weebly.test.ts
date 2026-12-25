import { describe, expect, it } from 'bun:test'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { weebly } from './weebly.js'

const feedClaimUrls = [
  'https://example.weebly.com/1/feed',
  'http://alice.weebly.com/5/feed',
  'https://example.weebly.com/wish-you-were-here/feed',
  'https://dave.weebly.com/blog/feed',
  'https://example.weebly.com/news.html/feed',
]

const feedMainUrls = ['http://alice.weebly.com/5/feed']

const feedLeftAloneUrls = [
  'https://example.weebly.com/wish-you-were-here',
  'https://example.com/1/feed',
]

describe('weebly', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the blog hint of %s', (value) => {
      expectFeedHint(weebly, [value, { key: 'weebly:blog' }], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://example.weebly.com/wish-you-were-here'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the root', () => {
      const value = 'https://example.weebly.com/'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with no page above it', () => {
      const value = 'https://example.weebly.com/feed'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed two segments deep', () => {
      const value = 'https://example.weebly.com/blog/archives/feed'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.weebly.com/1/feed'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://weebly.com/1/feed'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.weebly.com/1/feed'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/1/feed'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed with its route in another letter case', () => {
      const value = 'https://example.weebly.com/1/FEED'

      expect(weebly.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the default blog page of a site', () => {
      const value = 'https://example.weebly.com/'
      const params = { page: 'blog' }
      const expected = 'https://example.weebly.com/blog/feed'
      const pageFeeds = weebly.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://alice.weebly.com/5'
      const params = { page: '5' }
      const expected = 'http://alice.weebly.com/5/feed'
      const pageFeeds = weebly.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the feed of the default blog without a page slug', () => {
      const value = 'https://example.weebly.com/'
      const params = {}
      const expected = 'https://example.weebly.com/blog/feed'
      const pageFeeds = weebly.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(weebly, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(weebly.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop .html from the page of a blog feed', () => {
      const value = 'https://example.weebly.com/news.html/feed'
      const expected = 'https://example.weebly.com/news/feed'

      expect(weebly.getMainFeedUrl(value)).toBe(expected)
    })

    it('should drop www in front of a site under http', () => {
      const value = 'http://www.example.weebly.com/1/feed'
      const expected = 'http://example.weebly.com/1/feed'

      expect(weebly.getMainFeedUrl(value)).toBe(expected)
    })
  })
})
