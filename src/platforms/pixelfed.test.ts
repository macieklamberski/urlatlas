import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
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
    'https://example.com/alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Users/alice',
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

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should keep the scheme of an http instance', () => {
      const value = 'http://example.com/users/alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/users/alice.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should keep a dot in the username', () => {
      const value = 'https://example.com/bob.photo'
      const params = { username: 'bob.photo' }
      const expected = 'https://example.com/users/bob.photo.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should encode a slash in the username', () => {
      const value = 'https://example.com/alice'
      const params = { username: '../alice' }
      const expected = 'https://example.com/users/..%2Falice.atom'
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = 'https://example.com/alice'
      const params = {}
      const pageFeeds = pixelfed.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { username: 'alice' }

      expect(pixelfed.feeds.getFeedUrl('posts', value)).toBeUndefined()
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
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = pixelfed.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(pixelfed.pages.readUrl(value, options)).toBeUndefined()
    })
  })
})
