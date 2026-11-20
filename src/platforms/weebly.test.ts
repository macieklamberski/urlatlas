import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { weebly } from './weebly.js'

const claimedUrls = [
  'https://example.weebly.com/1/feed',
  'http://alice.weebly.com/5/feed',
  'https://example.weebly.com/wish-you-were-here/feed',
  'https://dave.weebly.com/blog/feed',
  'https://example.weebly.com/1/FEED',
]

const leftAloneUrls = [
  'https://example.weebly.com/1/feed',
  'http://alice.weebly.com/5/feed',
  'https://dave.weebly.com/blog/feed',
  'https://example.weebly.com/wish-you-were-here',
  'https://example.com/1/feed',
]

describe('weebly', () => {
  describe('getFeedHint', () => {
    it.each(claimedUrls)('should return the blog hint of %s', (value) => {
      const expected = { key: 'weebly:blog' }

      expect(weebly.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the default blog page of a site', () => {
      const value = 'https://example.weebly.com/'
      const params = { page: 'blog' }
      const expected = 'https://example.weebly.com/blog/feed'
      const pageFeeds = weebly.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog', params)).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://alice.weebly.com/5'
      const params = { page: '5' }
      const expected = 'http://alice.weebly.com/5/feed'
      const pageFeeds = weebly.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog', params)).toBe(expected)
    })

    it('should encode a space in the page slug', () => {
      const value = 'https://example.weebly.com/'
      const params = { page: 'wish you were here' }
      const expected = 'https://example.weebly.com/wish%20you%20were%20here/feed'
      const pageFeeds = weebly.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog', params)).toBe(expected)
    })

    it('should return undefined for the blog feed without a page slug', () => {
      const value = 'https://example.weebly.com/'
      const params = {}
      const pageFeeds = weebly.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog', params)).toBeUndefined()
    })

    it('should return undefined for the blog feed without a site', () => {
      const value = { page: 'blog' }

      expect(weebly.feeds.getFeedUrl('blog', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [weebly])).toBeUndefined()
    })
  })
})
