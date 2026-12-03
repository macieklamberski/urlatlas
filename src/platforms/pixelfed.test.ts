import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { pixelfed } from './pixelfed.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/alice-x',
    'user',
    { username: 'alice-x', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/bob.photo',
    'user',
    { username: 'bob.photo', scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Users/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/p/12345',
  'https://example.com/p/alice/123',
  'https://example.com/',
  'not-a-url',
]

describe('pixelfed', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on an instance, which nothing in the URL names', () => {
      const value = 'https://example.com/users/alice.atom'

      expect(pixelfed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/alice'

      expect(pixelfed.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the instance of a profile page', () => {
      const value = 'https://example.com/alice'
      const params = { username: 'alice' }
      const expected = 'https://example.com/users/alice.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http instance', () => {
      const value = 'http://example.com/users/alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/users/alice.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep a dot in the username', () => {
      const value = 'https://example.com/bob.photo'
      const params = { username: 'bob.photo' }
      const expected = 'https://example.com/users/bob.photo.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should encode a slash in the username', () => {
      const value = 'https://example.com/alice'
      const params = { username: '../alice' }
      const expected = 'https://example.com/users/..%2Falice.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = 'https://example.com/alice'
      const params = {}
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { username: 'alice' }

      expect(pixelfed.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(pixelfed.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on an instance', () => {
      const value = 'http://example.com/users/alice.atom'

      expect(getMainFeedUrl(value, [pixelfed])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Users/alice'
      const options = { base: [] }
      const page = pixelfed.pages.readUrl(value, options)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = pixelfed.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(pixelfed.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = pixelfed.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })

  describe('favicons', () => {
    it('should build the lookup URL of an account on its instance', () => {
      const value = { username: 'dansup' }
      const expected: FaviconEntry = {
        uri: 'https://pixelfed.social/api/v1/accounts/lookup?acct=dansup',
        key: 'api',
        pointers: ['/avatar'],
      }
      const site = pixelfed.favicons.forSite('https://pixelfed.social/dansup')

      expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should read the default avatar on any instance as a placeholder', () => {
      const value = 'https://pixelfed.social/storage/avatars/default.jpg'
      const expected = 'placeholder'
      const key = pixelfed.favicons.readUrl(value, { isAnyHost: true })?.key

      expect(key).toBe(expected)
    })

    it('should not read an uploaded avatar', () => {
      const value =
        'https://pixelfed.social/storage/avatars/000/000/000/000/000/000/2/mLZr2R47XEwbmasH2M3P_avatar.jpg?v=57'

      expect(pixelfed.favicons.readUrl(value, { isAnyHost: true })).toBeUndefined()
    })
  })
})
