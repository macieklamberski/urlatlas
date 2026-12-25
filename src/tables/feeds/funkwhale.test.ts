import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { funkwhale } from './funkwhale.js'

// A whole-host value that is no hostname, or ends in a dot.
const malformedInstances: Array<string> = [
  'alice:8080',
  '...example.com',
  'a,b.example.com',
  'a~b.example.com',
  `${'a'.repeat(64)}.example.com`,
  'social.example.com.',
]

describe('funkwhale', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a channel feed, which names no platform', () => {
      const value = 'https://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://example.org/channels/alice'

      expect(funkwhale.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the channel feed on the v1 path from a channel page', () => {
      const value = 'https://example.org/channels/alice'
      const params = { channel: 'alice' }
      const expected = 'https://example.org/api/v1/channels/alice/rss'
      const pageFeeds = funkwhale.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the channel feed under a root given', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'https://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'http://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the feed of a remote channel on the root given over the page', () => {
      const value = 'https://example.org/channels/alice@example.com'
      const params = {
        scheme: 'https',
        host: 'example.com',
        channel: 'alice',
      }
      const expected = 'https://example.com/api/v1/channels/alice/rss'
      const pageFeeds = funkwhale.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the feed of a remote channel over https from its instance', () => {
      const value = {
        instance: 'example.com',
        channel: 'alice',
      }
      const expected = 'https://example.com/api/v1/channels/alice/rss'

      expect(funkwhale.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it.each(malformedInstances)(
      'should build no feed of a remote channel on the instance %s',
      (instance) => {
        const value = {
          instance,
          channel: 'alice',
        }
        const feedUrl = funkwhale.getFeedUrl('channel', { values: value })

        expect(feedUrl).toBeUndefined()
      },
    )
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

      expect(funkwhale.getFeedEntry('channel', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/api/v1/channels/alice/rss'

      expect(funkwhale.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
