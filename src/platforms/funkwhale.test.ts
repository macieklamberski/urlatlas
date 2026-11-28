import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { funkwhale } from './funkwhale.js'

describe('funkwhale', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a channel feed, which names no platform', () => {
      const value = 'https://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://example.org/channels/alice'

      expect(funkwhale.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the channel feed on the v1 path from a channel page', () => {
      const value = 'https://example.org/channels/alice'
      const params = { channel: 'alice' }
      const expected = 'https://example.org/api/v1/channels/alice/rss'
      const pageFeeds = funkwhale.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', params)).toBe(expected)
    })

    it('should build the channel feed under a root given', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'https://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'http://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should build the feed of a remote channel on the root given over the page', () => {
      const value = 'https://example.org/channels/alice@example.com'
      const params = {
        scheme: 'https',
        host: 'example.com',
        channel: 'alice',
      }
      const expected = 'https://example.com/api/v1/channels/alice/rss'
      const pageFeeds = funkwhale.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', params)).toBe(expected)
    })

    it('should encode a stray percent sign in a channel name', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: '100%',
      }
      const expected = 'https://example.org/api/v1/channels/100%25/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should escape a slash in a channel name', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        channel: 'news/daily',
      }
      const expected = 'https://example.com/api/v1/channels/news%2Fdaily/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should encode a space in a channel name', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice bob',
      }
      const expected = 'https://example.org/api/v1/channels/alice%20bob/rss'

      expect(funkwhale.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should return undefined for a channel without a host', () => {
      const value = { channel: 'alice' }

      expect(funkwhale.feeds.getFeedUrl('channel', value)).toBeUndefined()
    })

    it('should return undefined for a root without a channel', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }

      expect(funkwhale.feeds.getFeedUrl('channel', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the channel feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/api/v1/channels/alice/rss',
        hint: { key: 'funkwhale:channel' },
      }

      expect(funkwhale.feeds.getFeedEntry('channel', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/api/v1/channels/alice/rss'

      expect(getMainFeedUrl(value, [funkwhale])).toBeUndefined()
    })
  })
})
