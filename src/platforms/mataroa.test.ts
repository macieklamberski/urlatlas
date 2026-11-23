import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { mataroa } from './mataroa.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.mataroa.blog/rss/', { key: 'mataroa:blog' }],
  ['https://alice.mataroa.blog/rss', { key: 'mataroa:blog' }],
  ['http://alice.mataroa.blog/rss/', { key: 'mataroa:blog' }],
  ['http://alice.mataroa.blog/rss', { key: 'mataroa:blog' }],
]

const feedLeftAloneUrls = [
  'https://alice.mataroa.blog/rss/',
  'https://alice.mataroa.blog/rss',
  'http://alice.mataroa.blog/rss/',
  'https://alice.mataroa.blog/blog/hello-world/',
  'https://example.com/rss/',
]

describe('mataroa', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(mataroa.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of the blog a post page is on', () => {
      const value = 'https://alice.mataroa.blog/blog/hello-world/'
      const expected = 'https://alice.mataroa.blog/rss/'
      const pageFeeds = mataroa.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.mataroa.blog/'
      const expected = 'http://alice.mataroa.blog/rss/'
      const pageFeeds = mataroa.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(mataroa.feeds.getFeedUrl('blog')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(mataroa.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [mataroa])).toBeUndefined()
    })
  })
})
