import { describe, expect, it } from 'bun:test'
import type { FaviconEntry, FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bookwyrm } from './bookwyrm.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'

const feedValues: Array<string> = [
  'https://example.com/user/alice/rss',
  'https://example.com/user/alice/rss-reviews',
  'https://example.com/user/alice/rss-quotes',
  'https://example.com/user/alice/rss-comments',
  'https://example.com/user/alice/books/to-read/rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://bookwyrm.social/user/mouse',
    'profile',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
  [
    'https://bookwyrm.social/user/mouse/reviews',
    'user',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
  [
    'https://bookwyrm.social/user/mouse/books/to-read',
    'shelf',
    {
      username: 'mouse',
      shelf: 'to-read',
      scheme: 'https',
      host: 'bookwyrm.social',
    },
  ],
  [
    'https://bookwyrm.social/user/mouse/shelf/read?page=2',
    'shelf',
    {
      username: 'mouse',
      shelf: 'read',
      scheme: 'https',
      host: 'bookwyrm.social',
    },
  ],
  [
    'https://bookwyrm.social/user/mouse/books/read/rss',
    'shelf',
    {
      username: 'mouse',
      shelf: 'read',
      scheme: 'https',
      host: 'bookwyrm.social',
    },
  ],
  [
    'https://bookwyrm.social/user/mouse/lists/favourites',
    'user',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
  [
    'http://example.org/books/user/alice@example.com',
    'profile',
    { username: 'alice@example.com', scheme: 'http', host: 'example.org', base: ['books'] },
  ],
  [
    'http://example.org/books/user/alice@example.com/lists',
    'user',
    { username: 'alice@example.com', scheme: 'http', host: 'example.org', base: ['books'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://bookwyrm.social/user/mouse/',
    'profile',
    { username: 'mouse', scheme: 'https', host: 'bookwyrm.social' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://bookwyrm.social/',
  'https://bookwyrm.social/user',
  'https://bookwyrm.social/book/12345',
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
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the reviews feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-reviews'

      expect(bookwyrm.feeds.getFeedUrl('reviews', { values: value })).toBe(expected)
    })

    it('should build the quotes feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-quotes'

      expect(bookwyrm.feeds.getFeedUrl('quotes', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/user/alice/rss-comments'

      expect(bookwyrm.feeds.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a shelf', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
        shelf: 'to-read',
      }
      const expected = 'https://example.com/user/alice/books/to-read/rss'

      expect(bookwyrm.feeds.getFeedUrl('shelf', { values: value })).toBe(expected)
    })

    it('should keep the @ in the name of a remote user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice@example.org',
      }
      const expected = 'https://example.com/user/alice@example.org/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should build the activity feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['books'],
        username: 'alice',
      }
      const expected = 'https://example.com/books/user/alice/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        username: 'alice',
      }
      const expected = 'http://example.org/user/alice/rss'

      expect(bookwyrm.feeds.getFeedUrl('activity', { values: value })).toBe(expected)
    })

    it('should return undefined for the activity feed without a host', () => {
      const value = { username: 'alice' }

      expect(bookwyrm.feeds.getFeedUrl('activity', { values: value })).toBeUndefined()
    })

    it('should return undefined for the activity feed without a username', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(bookwyrm.feeds.getFeedUrl('activity', { values: value })).toBeUndefined()
    })

    it('should build the shelf feed under books from a shelf read under shelf', () => {
      const value = 'https://example.com/user/alice/shelf/to-read/rss'
      const expected = 'https://example.com/user/alice/books/to-read/rss'
      const match = bookwyrm.feeds.readUrl(value, { isAnyHost: true })

      expect(bookwyrm.feeds.getFeedUrl('shelf', { values: match?.values ?? {} })).toBe(expected)
    })

    it('should return undefined for the shelf feed without a shelf', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }

      expect(bookwyrm.feeds.getFeedUrl('shelf', { values: value })).toBeUndefined()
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

      expect(bookwyrm.feeds.getFeedEntry('reviews', { values: value })).toEqual(expected)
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
      const pageFeeds = bookwyrm.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('shelf', { values: params })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/user/alice'
      const params = { username: 'alice' }
      const expected = 'http://example.org/user/alice/rss'
      const pageFeeds = bookwyrm.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an activity feed over http', () => {
      const value = 'http://example.com/user/alice/rss'

      expect(getMainFeedUrl(value, [bookwyrm])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bookwyrm.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(bookwyrm.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://bookwyrm.social/User/mouse'
      const options = { isAnyHost: true }
      const page = bookwyrm.pages.readUrl(value, options)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(bookwyrm.pages, [value, key, params], true, { isAnyHost: true })
      })
    })
  })

  describe('favicons', () => {
    it('should build the actor URL of a user on its instance', () => {
      const value = { username: 'mouse' }
      const expected: FaviconEntry = {
        uri: 'https://bookwyrm.social/user/mouse.json',
        key: 'api',
        pointers: ['/icon/url'],
      }
      const site = bookwyrm.favicons.forSite('https://bookwyrm.social/user/mouse')

      expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should read the default avatar on any instance as a placeholder', () => {
      const value = 'https://bookwyrm.social/static/images/default_avi.jpg'
      const expected = 'placeholder'
      const key = bookwyrm.favicons.readUrl(value, { isAnyHost: true })?.key

      expect(key).toBe(expected)
    })

    it('should read the hashed default avatar on any instance as a placeholder', () => {
      const value = 'https://bookwyrm.de/static/images/default_avi.04133735eaa7.jpg'
      const expected = 'placeholder'
      const key = bookwyrm.favicons.readUrl(value, { isAnyHost: true })?.key

      expect(key).toBe(expected)
    })
  })
})
