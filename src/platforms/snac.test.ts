import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { snac } from './snac.js'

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
})
