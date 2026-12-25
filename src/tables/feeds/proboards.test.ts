import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { proboards } from './proboards.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.proboards.com/rss/public', { key: 'proboards:posts' }],
  ['https://example.freeforums.net/rss/public', { key: 'proboards:posts' }],
  ['https://example.boards.net/rss/public', { key: 'proboards:posts' }],
  ['https://example.forums.net/rss/public', { key: 'proboards:posts' }],
  ['http://example.proboards.com/rss/public', { key: 'proboards:posts' }],
]

const feedMainUrls = ['http://example.freeforums.net/rss/public']

const feedLeftAloneUrls = [
  'https://example.proboards.com/rss/public/',
  'https://example.boards.net/rss/public/',
  'https://example.proboards.com/thread/71771/introductions',
  'https://forum.example.com/rss/public',
]

describe('proboards', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(proboards, [value, expected], false)
    })

    it('should return undefined for the forum home', () => {
      const value = 'https://example.proboards.com/'

      expect(proboards.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a thread page', () => {
      const value = 'https://example.proboards.com/thread/71771/introductions'

      expect(proboards.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path without the public segment', () => {
      const value = 'https://example.proboards.com/rss'

      expect(proboards.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://proboards.com/rss/public'

      expect(proboards.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.proboards.com/rss/public'

      expect(proboards.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://m.example.boards.net/rss/public'

      expect(proboards.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain, which nothing in the URL names', () => {
      const value = 'https://forum.example.com/rss/public'

      expect(proboards.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the forum a board page is on', () => {
      const value = 'https://example.proboards.com/board/15/general-board'
      const expected = 'https://example.proboards.com/rss/public'
      const pageFeeds = proboards.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a forum on boards.net', () => {
      const value = 'https://example.boards.net/'
      const expected = 'https://example.boards.net/rss/public'
      const pageFeeds = proboards.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http forum', () => {
      const value = 'http://example.freeforums.net/'
      const expected = 'http://example.freeforums.net/rss/public'
      const pageFeeds = proboards.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a forum on a custom domain', () => {
      const value = 'https://forum.example.com/thread/71771/introductions'
      const expected = 'https://forum.example.com/rss/public'
      const pageFeeds = proboards.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(proboards, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(proboards.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
