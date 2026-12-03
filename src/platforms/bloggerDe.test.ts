import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bloggerDe } from './bloggerDe.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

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
  'https://alice.blogger.de/rss',
  'http://alice.blogger.de/rss',
  'https://alice.blogger.de/rss?show=all',
  'https://alice.blogger.de/rss?topic=cooking',
]

const feedLeftAloneUrls = [
  'https://alice.blogger.de/topics/cooking/',
  'https://example.com/topics/cooking/rss',
]

const pageCases: Array<PageCase> = [
  ['https://alice.blogger.de/', 'blog', { host: 'alice.blogger.de', scheme: 'https' }],
  ['https://Alice.blogger.de/', 'blog', { host: 'alice.blogger.de', scheme: 'https' }],
  [
    'https://alice.blogger.de/stories/2918480/',
    'blog',
    { host: 'alice.blogger.de', scheme: 'https' },
  ],
  [
    'https://alice.blogger.de/topics/Ex Libris',
    'topic',
    { host: 'alice.blogger.de', topic: 'Ex Libris', scheme: 'https' },
  ],
  [
    'https://alice.blogger.de/topics/Best+of+2006/',
    'topic',
    { host: 'alice.blogger.de', topic: 'Best of 2006', scheme: 'https' },
  ],
  [
    'https://alice.blogger.de/topics/Best+of+2006/page/2',
    'topic',
    { host: 'alice.blogger.de', topic: 'Best of 2006', scheme: 'https' },
  ],
  [
    'http://alice.blogger.de/stories/2918480/',
    'blog',
    { host: 'alice.blogger.de', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.blogger.de/',
  'https://blogger.de/',
  'https://www.blogger.de/members/login',
  'https://example.com/rss',
  'https://example.com/',
  'not-a-url',
]

describe('bloggerDe', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bloggerDe.feeds.readUrl(value)

      expect(bloggerDe.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a story page', () => {
      const value = 'https://alice.blogger.de/stories/2918480/'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.blogger.de/'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://alice.blogger.de/topics/cooking/'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show value no row lists', () => {
      const value = 'https://alice.blogger.de/rss?show=none'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogger.de/rss'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.blogger.de/rss'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.blogger.de/rss'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(bloggerDe.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a story page is on', () => {
      const value = 'https://alice.blogger.de/stories/2918480/'
      const expected = 'https://alice.blogger.de/rss'
      const pageFeeds = bloggerDe.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.blogger.de/'
      const expected = 'http://alice.blogger.de/rss'
      const pageFeeds = bloggerDe.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the feed of posts and comments', () => {
      const value = 'https://alice.blogger.de/'
      const expected = 'https://alice.blogger.de/rss?show=all'
      const pageFeeds = bloggerDe.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts-comments')).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = 'https://alice.blogger.de/'
      const params = { topic: 'cooking' }
      const expected = 'https://alice.blogger.de/rss?topic=cooking'
      const pageFeeds = bloggerDe.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should encode a space in a topic', () => {
      const value = 'https://alice.blogger.de/'
      const params = { topic: 'Best of 2006' }
      const expected = 'https://alice.blogger.de/rss?topic=Best%20of%202006'
      const pageFeeds = bloggerDe.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should encode an ampersand and a non-ASCII letter in a topic', () => {
      const value = 'https://alice.blogger.de/'
      const params = { topic: 'Küche & Keller' }
      const expected = 'https://alice.blogger.de/rss?topic=K%C3%BCche%20%26%20Keller'
      const pageFeeds = bloggerDe.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should return undefined for the topic feed without a topic', () => {
      const value = 'https://alice.blogger.de/'
      const params = {}
      const pageFeeds = bloggerDe.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(bloggerDe.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = bloggerDe.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bloggerDe])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = bloggerDe.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bloggerDe])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [bloggerDe])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bloggerDe.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bloggerDe.pages.readUrl(value)).toBeUndefined()
    })
  })
})
