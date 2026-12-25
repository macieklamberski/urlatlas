import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { svbtle } from './svbtle.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.svbtle.com/feed', { key: 'svbtle:posts' }],
  ['http://alice.svbtle.com/feed', { key: 'svbtle:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.svbtle.com/feed/', { key: 'svbtle:posts' }],
  ['http://alice.svbtle.com/feed/', { key: 'svbtle:posts' }],
]

const feedMainUrls = ['http://alice.svbtle.com/feed']

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.svbtle.com/feed/', 'https://alice.svbtle.com/feed'],
  ['http://alice.svbtle.com/feed/', 'http://alice.svbtle.com/feed'],
]

const feedLeftAloneUrls = ['https://alice.svbtle.com/a-post', 'http://example.com/feed']

describe('svbtle', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(svbtle, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.svbtle.com/a-post'

      expect(svbtle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the feed', () => {
      const value = 'https://alice.svbtle.com/feed/extra'

      expect(svbtle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex', () => {
      const value = 'https://svbtle.com/feed'

      expect(svbtle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.svbtle.com/feed'

      expect(svbtle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.svbtle.com/feed'

      expect(svbtle.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/feed'

      expect(svbtle.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(svbtle, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a post is on', () => {
      const value = 'https://alice.svbtle.com/a-post'
      const expected = 'https://alice.svbtle.com/feed'
      const pageFeeds = svbtle.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.svbtle.com/'
      const expected = 'http://alice.svbtle.com/feed'
      const pageFeeds = svbtle.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a blog on a custom domain', () => {
      const value = 'https://example.com/a-post'
      const expected = 'https://example.com/feed'
      const pageFeeds = svbtle.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://alice.svbtle.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.svbtle.com/feed',
        hint: { key: 'svbtle:posts' },
      }
      const pageFeeds = svbtle.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(svbtle, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(svbtle.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(svbtle, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(svbtle, [value, expected], true)
      })
    })
  })
})
