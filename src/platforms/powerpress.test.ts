import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { powerpress } from './powerpress.js'

const feedValues: Array<string> = [
  'https://example.com/feed/podcast/',
  'https://example.com/feed/podcast',
  'https://example.com/blog/feed/podcast/',
]

describe('powerpress', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(powerpress.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed under a root', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/feed/podcast/'

      expect(powerpress.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should build the podcast feed under a root with a base path', () => {
      const value = { root: 'https://example.com/blog' }
      const expected = 'https://example.com/blog/feed/podcast/'

      expect(powerpress.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should build the podcast feed under a root with a trailing slash', () => {
      const value = { root: 'https://example.com/blog/' }
      const expected = 'https://example.com/blog/feed/podcast/'

      expect(powerpress.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should return undefined for the podcast feed without a root', () => {
      const value = {}

      expect(powerpress.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the podcast feed with its hint at the origin of an episode page', () => {
      const value = 'https://example.com/an-episode/'
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/podcast/',
        hint: { key: 'powerpress:podcast' },
      }
      const pageFeeds = powerpress.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })

    it('should build the podcast feed under a root the caller names', () => {
      const value = 'https://example.com/blog/an-episode/'
      const params = { root: 'https://example.com/blog' }
      const expected = 'https://example.com/blog/feed/podcast/'
      const pageFeeds = powerpress.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('podcast', params)).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/an-episode/'
      const expected = 'http://example.com/feed/podcast/'
      const pageFeeds = powerpress.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(powerpress.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a podcast feed over http', () => {
      const value = 'http://example.com/feed/podcast/'

      expect(getMainFeedUrl(value, [powerpress])).toBeUndefined()
    })
  })
})
