import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { mataroa } from './mataroa.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.mataroa.blog/rss/', { key: 'mataroa:blog' }],
  ['http://alice.mataroa.blog/rss/', { key: 'mataroa:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.mataroa.blog/rss', { key: 'mataroa:blog' }],
  ['http://alice.mataroa.blog/rss', { key: 'mataroa:blog' }],
]

const feedMainUrls = ['http://alice.mataroa.blog/rss/']

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.mataroa.blog/rss', 'https://alice.mataroa.blog/rss/'],
  ['http://alice.mataroa.blog/rss', 'http://alice.mataroa.blog/rss/'],
]

const feedLeftAloneUrls = [
  'https://alice.mataroa.blog/blog/hello-world/',
  'https://example.com/rss/',
]

describe('mataroa', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(mataroa, [value, expected], false)
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.mataroa.blog/'

      expect(mataroa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.mataroa.blog/blog/hello-world/'

      expect(mataroa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path two segments deep', () => {
      const value = 'https://alice.mataroa.blog/blog/rss/'

      expect(mataroa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://mataroa.blog/rss/'

      expect(mataroa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.mataroa.blog/rss/'

      expect(mataroa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.mataroa.blog/rss/'

      expect(mataroa.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss/'

      expect(mataroa.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(mataroa, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of the blog a post page is on', () => {
      const value = 'https://alice.mataroa.blog/blog/hello-world/'
      const expected = 'https://alice.mataroa.blog/rss/'
      const pageFeeds = mataroa.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.mataroa.blog/'
      const expected = 'http://alice.mataroa.blog/rss/'
      const pageFeeds = mataroa.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(mataroa, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(mataroa.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(mataroa, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(mataroa, [value, expected], true)
      })
    })
  })
})
