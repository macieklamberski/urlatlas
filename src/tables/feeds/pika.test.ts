import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { pika } from './pika.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.pika.page/posts_feed', { key: 'pika:posts', format: 'atom' }],
  ['http://alice.pika.page/posts_feed', { key: 'pika:posts', format: 'atom' }],
  ['https://alice.pika.page/posts_feed.atom', { key: 'pika:posts', format: 'atom' }],
  ['https://alice.pika.page/feed', { key: 'pika:posts', format: 'atom' }],
  ['https://alice.pika.page/posts_feed.rss', { key: 'pika:posts', format: 'rss' }],
  ['https://alice.pika.page/tag/tech/feed', { key: 'pika:tag', format: 'atom' }],
  ['https://alice.pika.page/tag/tech/feed.atom', { key: 'pika:tag', format: 'atom' }],
  ['https://alice.pika.page/tag/tech/feed.rss', { key: 'pika:tag', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.pika.page/tag/tech/feed/', { key: 'pika:tag', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.pika.page/posts_feed.atom', 'https://alice.pika.page/posts_feed'],
  ['https://alice.pika.page/feed', 'https://alice.pika.page/posts_feed'],
  ['http://alice.pika.page/feed', 'http://alice.pika.page/posts_feed'],
  ['https://alice.pika.page/tag/tech/feed.atom', 'https://alice.pika.page/tag/tech/feed'],
  ['http://alice.pika.page/tag/tech/feed.atom', 'http://alice.pika.page/tag/tech/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.pika.page/tag/tech/feed/', 'https://alice.pika.page/tag/tech/feed'],
]

const feedMainUrls = ['http://alice.pika.page/posts_feed']

const feedLeftAloneUrls = ['https://alice.pika.page/tag/tech', 'https://example.com/posts_feed']

describe('pika', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(pika, [value, expected], false)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://alice.pika.page/tag/tech'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog post', () => {
      const value = 'https://alice.pika.page/posts/hello'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.pika.page/'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the /feed path with an RSS extension', () => {
      const value = 'https://alice.pika.page/feed.rss'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://pika.page/posts_feed'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.pika.page/posts_feed'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.alice.pika.page/posts_feed'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/posts_feed'

      expect(pika.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(pika, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom posts feed of the blog a post page is on', () => {
      const value = 'https://alice.pika.page/posts/hello'
      const params = {}
      const expected = 'https://alice.pika.page/posts_feed'
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS posts feed of a blog', () => {
      const value = 'https://alice.pika.page/'
      const params = {}
      const expected = 'https://alice.pika.page/posts_feed.rss'
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = 'https://alice.pika.page/tag/tech'
      const params = { tag: 'tech' }
      const expected = 'https://alice.pika.page/tag/tech/feed'
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = 'https://alice.pika.page/tag/tech'
      const params = { tag: 'tech' }
      const expected = 'https://alice.pika.page/tag/tech/feed.rss'
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.pika.page/'
      const params = {}
      const expected = 'http://alice.pika.page/posts_feed'
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a tag with its hint', () => {
      const value = 'https://alice.pika.page/tag/tech'
      const params = { tag: 'tech' }
      const expected: FeedEntry = {
        uri: 'https://alice.pika.page/tag/tech/feed.rss',
        hint: { key: 'pika:tag', format: 'rss' },
      }
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedEntry('tag', { values: params, format: 'rss' })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the Atom posts feed under its three paths', () => {
      const value = 'https://alice.pika.page/'
      const params = {}
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pika.page/posts_feed',
          'https://alice.pika.page/posts_feed.atom',
          'https://alice.pika.page/feed',
        ],
        hint: { key: 'pika:posts', format: 'atom' },
      }
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the Atom tag feed with and without its extension', () => {
      const value = 'https://alice.pika.page/'
      const params = { tag: 'tech' }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pika.page/tag/tech/feed',
          'https://alice.pika.page/tag/tech/feed.atom',
        ],
        hint: { key: 'pika:tag', format: 'atom' },
      }
      const pageFeeds = pika.forSite(value)

      expect(pageFeeds?.getFeedSpellings('tag', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(pika, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(pika, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(pika.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(pika, [value, expected], true)
      })
    })
  })
})
