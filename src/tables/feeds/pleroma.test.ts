import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { pleroma } from './pleroma.js'

const feedValues: Array<string> = [
  'https://example.com/users/alice/feed.atom',
  'https://example.com/users/alice/feed.rss',
]

describe('pleroma', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(pleroma.getFeedHint(value)).toBeUndefined()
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

      expect(pleroma.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the rss feed of a profile under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/users/alice/feed.rss'

      expect(pleroma.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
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
      const pageFeeds = pleroma.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: params, format: 'atom' })).toEqual(expected)
    })

    it('should build the rss feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/users/alice/statuses'
      const params = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://example.com/users/alice/feed.rss',
        hint: { key: 'pleroma:posts', format: 'rss' },
      }
      const pageFeeds = pleroma.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: params, format: 'rss' })).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/@alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/users/alice/feed.atom'
      const pageFeeds = pleroma.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a profile feed over http', () => {
      const value = 'http://example.com/users/alice/feed.atom'

      expect(pleroma.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
