import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { bloggerDe } from './bloggerDe.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.blogger.de/rss', { key: 'blogger-de:posts' }],
  ['http://alice.blogger.de/rss', { key: 'blogger-de:posts' }],
  ['https://alice.blogger.de/topics/cooking/rss', { key: 'blogger-de:posts' }],
  ['https://alice.blogger.de/rss?show=all', { key: 'blogger-de:posts-comments' }],
  ['http://alice.blogger.de/rss?show=all', { key: 'blogger-de:posts-comments' }],
  ['https://alice.blogger.de/rss?topic=cooking', { key: 'blogger-de:topic' }],
  ['http://alice.blogger.de/rss?topic=cooking', { key: 'blogger-de:topic' }],
  ['https://alice.blogger.de/rss?topic=Ex%20Libris', { key: 'blogger-de:topic' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.blogger.de/topics/cooking/rss', 'https://alice.blogger.de/rss'],
  ['https://alice.blogger.de/topics/Best+of+2006/rss', 'https://alice.blogger.de/rss'],
]

const feedMainUrls = [
  'http://alice.blogger.de/rss',
  'https://alice.blogger.de/rss?show=all',
  'https://alice.blogger.de/rss?topic=cooking',
]

const feedLeftAloneUrls = [
  'https://alice.blogger.de/topics/cooking/',
  'https://example.com/topics/cooking/rss',
]

describe('bloggerDe', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bloggerDe, [value, expected], false)
    })

    it('should return undefined for a story page', () => {
      const value = 'https://alice.blogger.de/stories/2918480/'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.blogger.de/'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://alice.blogger.de/topics/cooking/'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show value no row lists', () => {
      const value = 'https://alice.blogger.de/rss?show=none'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogger.de/rss'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.blogger.de/rss'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.blogger.de/rss'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(bloggerDe.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a story page is on', () => {
      const value = 'https://alice.blogger.de/stories/2918480/'
      const expected = 'https://alice.blogger.de/rss'
      const pageFeeds = bloggerDe.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.blogger.de/'
      const expected = 'http://alice.blogger.de/rss'
      const pageFeeds = bloggerDe.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the feed of posts and comments', () => {
      const value = 'https://alice.blogger.de/'
      const expected = 'https://alice.blogger.de/rss?show=all'
      const pageFeeds = bloggerDe.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-comments')).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = 'https://alice.blogger.de/'
      const params = { topic: 'cooking' }
      const expected = 'https://alice.blogger.de/rss?topic=cooking'
      const pageFeeds = bloggerDe.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(bloggerDe, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(bloggerDe, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(bloggerDe.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
