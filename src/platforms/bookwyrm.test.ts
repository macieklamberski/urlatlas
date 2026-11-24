import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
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
      expect(bookwyrm.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the activity feed of a user', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', value)).toBe(expected)
    })

    it('should build the reviews feed of a user', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-reviews'

      expect(bookwyrm.feeds.getFeedUrl('reviews', value)).toBe(expected)
    })

    it('should build the quotes feed of a user', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-quotes'

      expect(bookwyrm.feeds.getFeedUrl('quotes', value)).toBe(expected)
    })

    it('should build the comments feed of a user', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-comments'

      expect(bookwyrm.feeds.getFeedUrl('comments', value)).toBe(expected)
    })

    it('should build the feed of a shelf', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice',
        section: 'books',
        shelf: 'to-read',
      }
      const expected = 'https://example.com/user/alice/books/to-read/rss'

      expect(bookwyrm.feeds.getFeedUrl('shelf', value)).toBe(expected)
    })

    it('should keep the @ in the name of a remote user', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice@example.org',
      }
      const expected = 'https://example.com/user/alice@example.org/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', value)).toBe(expected)
    })

    it('should build the activity feed under a root with a base path', () => {
      const value = {
        root: 'https://example.com/books',
        username: 'alice',
      }
      const expected = 'https://example.com/books/user/alice/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', value)).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        root: 'https://example.com/books/',
        username: 'alice',
      }
      const expected = 'https://example.com/books/user/alice/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        root: 'http://example.org',
        username: 'alice',
      }
      const expected = 'http://example.org/user/alice/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', value)).toBe(expected)
    })

    it('should return undefined for the activity feed without a root', () => {
      const value = { username: 'alice' }

      expect(bookwyrm.feeds.getFeedUrl('activity', value)).toBeUndefined()
    })

    it('should return undefined for the activity feed without a username', () => {
      const value = { root: 'https://example.com' }

      expect(bookwyrm.feeds.getFeedUrl('activity', value)).toBeUndefined()
    })

    it('should return undefined for the shelf feed without a shelf', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice',
        section: 'books',
      }

      expect(bookwyrm.feeds.getFeedUrl('shelf', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the reviews feed of a user with its hint', () => {
      const value = {
        root: 'https://example.com',
        username: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/user/alice/rss-reviews',
        hint: { key: 'bookwyrm:reviews' },
      }

      expect(bookwyrm.feeds.getFeedEntry('reviews', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the shelf feed at the origin of a shelf page', () => {
      const value = 'https://example.com/user/alice/books/to-read'
      const params = {
        username: 'alice',
        section: 'books',
        shelf: 'to-read',
      }
      const expected = 'https://example.com/user/alice/books/to-read/rss'
      const pageFeeds = bookwyrm.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('shelf', params)).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/user/alice'
      const params = { username: 'alice' }
      const expected = 'http://example.org/user/alice/rss'
      const pageFeeds = bookwyrm.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('activity', params)).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an activity feed over http', () => {
      const value = 'http://example.com/user/alice/rss'

      expect(getMainFeedUrl(value, [bookwyrm])).toBeUndefined()
    })
  })
})
