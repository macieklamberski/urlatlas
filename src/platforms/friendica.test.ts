import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { friendica } from './friendica.js'

const feedValues: Array<string> = [
  'https://example.com/feed/admin',
  'https://example.com/feed/admin/comments',
  'https://example.com/feed/admin/replies',
  'https://example.com/feed/admin/activity',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/profile/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/u/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/~alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profile/admin',
    'profile',
    { username: 'admin', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profile/admin/photos',
    'profile',
    { username: 'admin', scheme: 'https', host: 'example.com' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.com/Profile/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Profile/admin',
    'profile',
    { username: 'admin', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/about', 'not-a-url']

describe('friendica', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(friendica.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/profile/admin'

      expect(friendica.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin'
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the comments feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/comments'
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params })).toBe(expected)
    })

    it('should build the replies feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/replies'
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('replies', { values: params })).toBe(expected)
    })

    it('should build the activity feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/activity'
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http server', () => {
      const value = 'http://example.org/profile/admin/photos'
      const params = { username: 'admin' }
      const expected = 'http://example.org/feed/admin'
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should encode a space and a slash in a username', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'a b/c' }
      const expected = 'https://example.com/feed/a%20b%2Fc'
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = 'https://example.com/profile/admin'
      const params = {}
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { username: 'admin' }

      expect(friendica.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the replies feed with its hint', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/admin/replies',
        hint: { key: 'friendica:replies' },
      }
      const pageFeeds = friendica.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('replies', { values: params })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(friendica.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a server', () => {
      const value = 'http://example.com/feed/admin'

      expect(getMainFeedUrl(value, [friendica])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = friendica.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(friendica.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Profile/alice'
      const options = { isAnyHost: true }
      const page = friendica.pages.readUrl(value, options)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = friendica.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
