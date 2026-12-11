import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { pleroma } from './pleroma.js'

const feedValues: Array<string> = [
  'https://example.com/users/alice/feed.atom',
  'https://example.com/users/alice/feed.rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://pleroma.example/users/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/users/alice/feed.atom',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/@alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/about',
    'profile',
    { username: 'about', scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/api/pleroma/frontend_configurations',
    'api',
    { scheme: 'https', host: 'pleroma.example' },
  ],
  [
    'https://pleroma.example/users/j%C3%B6rg',
    'profile',
    { username: 'jörg', scheme: 'https', host: 'pleroma.example' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://pleroma.example/alice/',
    'profile',
    { scheme: 'https', host: 'pleroma.example', username: 'alice' },
  ],
  [
    'https://pleroma.example/@alice/',
    'profile',
    { scheme: 'https', host: 'pleroma.example', username: 'alice' },
  ],
  [
    'https://pleroma.example/Users/alice',
    'profile',
    { username: 'alice', scheme: 'https', host: 'pleroma.example' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://pleroma.example/',
  'https://pleroma.example/main/all',
  'not-a-url',
  'https://pleroma.example/api/v1/instance',
]

describe('pleroma', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(pleroma.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the atom feed of a profile under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/users/alice/feed.atom'

      expect(pleroma.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the rss feed of a profile under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/users/alice/feed.rss'

      expect(pleroma.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice example',
      }
      const expected = 'https://example.com/users/alice%20example/feed.atom'

      expect(pleroma.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for a profile feed without a username', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(pleroma.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for a profile feed without a host', () => {
      const value = { username: 'alice' }

      expect(pleroma.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the atom feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/users/alice/statuses'
      const params = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://example.com/users/alice/feed.atom',
        hint: { key: 'pleroma:posts', format: 'atom' },
      }
      const pageFeeds = pleroma.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: params, format: 'atom' })).toEqual(expected)
    })

    it('should build the rss feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/users/alice/statuses'
      const params = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://example.com/users/alice/feed.rss',
        hint: { key: 'pleroma:posts', format: 'rss' },
      }
      const pageFeeds = pleroma.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: params, format: 'rss' })).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/@alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/users/alice/feed.atom'
      const pageFeeds = pleroma.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for a profile feed without a username', () => {
      const value = 'https://example.com/main/all'
      const pageFeeds = pleroma.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(pleroma.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a profile feed over http', () => {
      const value = 'http://example.com/users/alice/feed.atom'

      expect(getMainFeedUrl(value, [pleroma])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      expectRead(pleroma.pages, [value, key, params], false, { base: [] })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(pleroma.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://pleroma.example/Users/alice'
      const options = { isAnyHost: true }
      const page = pleroma.pages.readUrl(value, options)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          expectRead(pleroma.pages, [value, key, params], true, { base: [] })
        },
      )
    })
  })
})
