import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { snac } from './snac.js'

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/snac/alice/', 'user', { user: 'alice', root: 'https://example.com/snac' }],
  ['https://example.org/alice', 'user', { user: 'alice', root: 'https://example.org' }],
  ['https://example.org/snac/alice', 'user', { user: 'alice', root: 'https://example.org/snac' }],
  ['https://example.org/snac/alice/', 'user', { user: 'alice', root: 'https://example.org/snac' }],
  [
    'https://example.org/social/alice/p/1790085034.546035',
    'post',
    { user: 'alice', postId: '1790085034.546035', root: 'https://example.org/social' },
  ],
  [
    'https://example.org/social/alice/P/1790085034.546035',
    'post',
    { user: 'alice', postId: '1790085034.546035', root: 'https://example.org/social' },
  ],
  [
    'https://example.org/alice/h/2026-05.html',
    'history',
    { user: 'alice', month: '2026-05.html', root: 'https://example.org' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.org/', 'not-a-url']

describe('snac', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a user feed, which names no platform', () => {
      const value = 'https://example.org/alice.rss'

      expect(snac.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://example.org/alice'

      expect(snac.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a user from a user page', () => {
      const value = 'https://example.org/alice'
      const params = { user: 'alice' }
      const expected = 'https://example.org/alice.rss'
      const pageFeeds = snac.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should build the posts feed under a root given', () => {
      const value = {
        root: 'https://example.org',
        user: 'alice',
      }
      const expected = 'https://example.org/alice.rss'

      expect(snac.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should build the posts feed under a root that holds a sub-path', () => {
      const value = {
        root: 'https://example.org/snac/',
        user: 'alice',
      }
      const expected = 'https://example.org/snac/alice.rss'

      expect(snac.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should build the posts feed on the root given over the page', () => {
      const value = 'https://example.org/snac/alice'
      const params = {
        root: 'https://example.org/snac/',
        user: 'alice',
      }
      const expected = 'https://example.org/snac/alice.rss'
      const pageFeeds = snac.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should keep the scheme of an http root', () => {
      const value = {
        root: 'http://example.org',
        user: 'alice',
      }
      const expected = 'http://example.org/alice.rss'

      expect(snac.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should encode a space in a user name', () => {
      const value = {
        root: 'https://example.org',
        user: 'alice bob',
      }
      const expected = 'https://example.org/alice%20bob.rss'

      expect(snac.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should encode a stray percent sign in a user name', () => {
      const value = {
        root: 'https://example.org',
        user: '100%',
      }
      const expected = 'https://example.org/100%25.rss'

      expect(snac.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for a user without a root', () => {
      const value = { user: 'alice' }

      expect(snac.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for a root without a user', () => {
      const value = { root: 'https://example.org' }

      expect(snac.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed with its hint', () => {
      const value = {
        root: 'https://example.org/snac/',
        user: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/snac/alice.rss',
        hint: { key: 'snac:posts' },
      }

      expect(snac.feeds.getFeedEntry('posts', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a user feed over http', () => {
      const value = 'http://example.org/alice.rss'

      expect(getMainFeedUrl(value, [snac])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = snac.pages.read(value, options)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(snac.pages.read(value, options)).toBeUndefined()
    })
  })
})
