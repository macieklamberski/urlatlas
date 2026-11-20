import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { proboards } from './proboards.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.proboards.com/rss/public', { key: 'proboards:posts' }],
  ['https://example.freeforums.net/rss/public', { key: 'proboards:posts' }],
  ['https://example.boards.net/rss/public', { key: 'proboards:posts' }],
  ['http://example.proboards.com/rss/public', { key: 'proboards:posts' }],
  ['https://example.proboards.com/rss/public/', { key: 'proboards:posts' }],
]

const feedLeftAloneUrls = [
  'https://example.proboards.com/rss/public',
  'http://example.freeforums.net/rss/public',
  'https://example.boards.net/rss/public/',
  'https://example.proboards.com/thread/71771/introductions',
  'https://forum.example.com/rss/public',
]

describe('proboards', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(proboards.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the forum home', () => {
      const value = 'https://example.proboards.com/'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a thread page', () => {
      const value = 'https://example.proboards.com/thread/71771/introductions'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path without the public segment', () => {
      const value = 'https://example.proboards.com/rss'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://proboards.com/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.proboards.com/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host of a forum', () => {
      const value = 'https://www.example.boards.net/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://m.example.boards.net/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain, which nothing in the URL names', () => {
      const value = 'https://forum.example.com/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the forum a board page is on', () => {
      const value = 'https://example.proboards.com/board/15/general-board'
      const expected = 'https://example.proboards.com/rss/public'
      const pageFeeds = proboards.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a forum on boards.net', () => {
      const value = 'https://example.boards.net/'
      const expected = 'https://example.boards.net/rss/public'
      const pageFeeds = proboards.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http forum', () => {
      const value = 'http://example.freeforums.net/'
      const expected = 'http://example.freeforums.net/rss/public'
      const pageFeeds = proboards.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a forum on a custom domain', () => {
      const value = 'https://forum.example.com/thread/71771/introductions'
      const expected = 'https://forum.example.com/rss/public'
      const pageFeeds = proboards.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(proboards.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(proboards.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [proboards])).toBeUndefined()
    })
  })
})
