import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { castopod } from './castopod.js'

const feedValues: Array<string> = [
  'https://example.com/@alice/feed.xml',
  'https://example.com/podcasts/@alice/feed.xml',
]

describe('castopod', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(castopod.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast under a root', () => {
      const value = {
        root: 'https://example.com',
        handle: 'alice',
      }
      const expected = 'https://example.com/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should build the feed of a podcast under a root with a base path', () => {
      const value = {
        root: 'https://example.com/podcasts',
        handle: 'alice',
      }
      const expected = 'https://example.com/podcasts/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        root: 'https://example.com/podcasts/',
        handle: 'alice',
      }
      const expected = 'https://example.com/podcasts/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        root: 'http://example.org',
        handle: 'alice',
      }
      const expected = 'http://example.org/@alice/feed.xml'

      expect(castopod.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should return undefined for the podcast feed without a root', () => {
      const value = { handle: 'alice' }

      expect(castopod.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })

    it('should return undefined for the podcast feed without a handle', () => {
      const value = { root: 'https://example.com' }

      expect(castopod.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a podcast with its hint', () => {
      const value = {
        root: 'https://example.com',
        handle: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice/feed.xml',
        hint: { key: 'castopod:podcast' },
      }

      expect(castopod.feeds.getFeedEntry('podcast', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a podcast page', () => {
      const value = 'https://example.com/@alice/episodes'
      const expected = 'https://example.com/@alice/feed.xml'
      const feedUrl = castopod.feeds.forUrl(value)?.getFeedUrl('podcast', { handle: 'alice' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/@alice'
      const expected = 'http://example.org/@alice/feed.xml'
      const feedUrl = castopod.feeds.forUrl(value)?.getFeedUrl('podcast', { handle: 'alice' })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the podcast feed without a handle', () => {
      const value = 'https://example.com/@alice'
      const feedUrl = castopod.feeds.forUrl(value)?.getFeedUrl('podcast', {})

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a podcast feed over http', () => {
      const value = 'http://example.com/@alice/feed.xml'

      expect(getMainFeedUrl(value, [castopod])).toBeUndefined()
    })
  })
})
