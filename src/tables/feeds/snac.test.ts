import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { snac } from './snac.js'

describe('snac', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a user feed, which names no platform', () => {
      const value = 'https://example.org/alice.rss'

      expect(snac.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://example.org/alice'

      expect(snac.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a user from a user page', () => {
      const value = 'https://example.org/alice'
      const params = { user: 'alice' }
      const expected = 'https://example.org/alice.rss'
      const pageFeeds = snac.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the posts feed under a root given', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        user: 'alice',
      }
      const expected = 'https://example.org/alice.rss'

      expect(snac.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed under a root that holds a sub-path', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['snac'],
        user: 'alice',
      }
      const expected = 'https://example.org/snac/alice.rss'

      expect(snac.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed on the root given over the page', () => {
      const value = 'https://example.org/snac/alice'
      const params = {
        scheme: 'https',
        host: 'example.org',
        base: ['snac'],
        user: 'alice',
      }
      const expected = 'https://example.org/snac/alice.rss'
      const pageFeeds = snac.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        user: 'alice',
      }
      const expected = 'http://example.org/alice.rss'

      expect(snac.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['snac'],
        user: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/snac/alice.rss',
        hint: { key: 'snac:posts' },
      }

      expect(snac.getFeedEntry('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a user feed over http', () => {
      const value = 'http://example.org/alice.rss'

      expect(snac.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
