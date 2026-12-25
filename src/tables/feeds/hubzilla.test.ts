import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { hubzilla } from './hubzilla.js'

const feedValues: Array<string> = [
  'https://example.com/feed/alice',
  'https://example.com/hub/feed/alice',
]

describe('hubzilla', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(hubzilla.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a channel under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        channel: 'alice',
      }
      const expected = 'https://example.org/feed/alice'

      expect(hubzilla.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should build the feed of a channel under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['hub'],
        channel: 'alice',
      }
      const expected = 'https://example.org/hub/feed/alice'

      expect(hubzilla.getFeedUrl('channel', { values: value })).toBe(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a channel page', () => {
      const value = 'https://example.org/channel/alice'
      const expected = 'https://example.org/feed/alice'
      const feedUrl = hubzilla
        .forSite(value)
        ?.getFeedUrl('channel', { values: { channel: 'alice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should return the feed of a channel with its hint', () => {
      const value = 'https://example.org/channel/alice'
      const expected: FeedEntry = {
        uri: 'https://example.org/feed/alice',
        hint: { key: 'hubzilla:channel' },
      }
      const feed = hubzilla
        .forSite(value)
        ?.getFeedEntry('channel', { values: { channel: 'alice' } })

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/profile/alice'
      const expected = 'http://example.org/feed/alice'
      const feedUrl = hubzilla
        .forSite(value)
        ?.getFeedUrl('channel', { values: { channel: 'alice' } })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a channel feed over http', () => {
      const value = 'http://example.org/feed/alice'

      expect(hubzilla.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
