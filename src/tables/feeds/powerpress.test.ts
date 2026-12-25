import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { powerpress } from './powerpress.js'

const feedValues: Array<string> = [
  'https://example.com/feed/podcast/',
  'https://example.com/feed/podcast',
  'https://example.com/blog/feed/podcast/',
]

describe('powerpress', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(powerpress.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/podcast/'

      expect(powerpress.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the podcast feed under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/podcast/'

      expect(powerpress.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the podcast feed under a base with a trailing slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/podcast/'

      expect(powerpress.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the podcast feed with its hint at the origin of an episode page', () => {
      const value = 'https://example.com/an-episode/'
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/podcast/',
        hint: { key: 'powerpress:podcast' },
      }
      const pageFeeds = powerpress.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })

    it('should build the podcast feed under a base the caller names', () => {
      const value = 'https://example.com/blog/an-episode/'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/podcast/'
      const pageFeeds = powerpress.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/an-episode/'
      const expected = 'http://example.com/feed/podcast/'
      const pageFeeds = powerpress.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a podcast feed over http', () => {
      const value = 'http://example.com/feed/podcast/'

      expect(powerpress.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
