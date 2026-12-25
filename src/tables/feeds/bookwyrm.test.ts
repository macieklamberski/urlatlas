import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { bookwyrm } from './bookwyrm.js'

const feedValues: Array<string> = [
  'https://example.com/user/alice/rss',
  'https://example.com/user/alice/rss-reviews',
  'https://example.com/user/alice/rss-quotes',
  'https://example.com/user/alice/rss-comments',
  'https://example.com/user/alice/books/to-read/rss',
]

describe('bookwyrm', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(bookwyrm.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss'

      expect(bookwyrm.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the reviews feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-reviews'

      expect(bookwyrm.getFeedUrl('reviews', { values: value })).toBe(expected)
    })

    it('should build the quotes feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-quotes'

      expect(bookwyrm.getFeedUrl('quotes', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-comments'

      expect(bookwyrm.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a shelf', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
        shelf: 'to-read',
      }
      const expected = 'https://example.com/user/alice/books/to-read/rss'

      expect(bookwyrm.getFeedUrl('shelf', { values: value })).toBe(expected)
    })

    it('should keep the @ in the name of a remote user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice@example.org',
      }
      const expected = 'https://example.com/user/alice@example.org/rss'

      expect(bookwyrm.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the activity feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['books'],
        username: 'alice',
      }
      const expected = 'https://example.com/books/user/alice/rss'

      expect(bookwyrm.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        username: 'alice',
      }
      const expected = 'http://example.org/user/alice/rss'

      expect(bookwyrm.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the shelf feed under books from a shelf read under shelf', () => {
      const value = 'https://example.com/user/alice/shelf/to-read/rss'
      const expected = 'https://example.com/user/alice/books/to-read/rss'
      const match = bookwyrm.readUrl(value, { isAnyHost: true })

      expect(bookwyrm.getFeedUrl('shelf', { values: match?.values ?? {} })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the reviews feed of a user with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/user/alice/rss-reviews',
        hint: { key: 'bookwyrm:reviews' },
      }

      expect(bookwyrm.getFeedEntry('reviews', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the shelf feed at the origin of a shelf page', () => {
      const value = 'https://example.com/user/alice/books/to-read'
      const params = {
        username: 'alice',
        shelf: 'to-read',
      }
      const expected = 'https://example.com/user/alice/books/to-read/rss'
      const pageFeeds = bookwyrm.forSite(value)

      expect(pageFeeds?.getFeedUrl('shelf', { values: params })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/user/alice'
      const params = { username: 'alice' }
      const expected = 'http://example.org/user/alice/rss'
      const pageFeeds = bookwyrm.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an activity feed over http', () => {
      const value = 'http://example.com/user/alice/rss'

      expect(bookwyrm.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
