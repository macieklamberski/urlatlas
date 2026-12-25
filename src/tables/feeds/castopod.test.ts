import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { castopod } from './castopod.js'

const feedValues: Array<string> = [
  'https://example.com/@alice/feed.xml',
  'https://example.com/podcasts/@alice/feed.xml',
]

describe('castopod', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(castopod.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        handle: 'alice',
      }
      const expected = 'https://example.com/@alice/feed.xml'

      expect(castopod.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the feed of a podcast under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['podcasts'],
        handle: 'alice',
      }
      const expected = 'https://example.com/podcasts/@alice/feed.xml'

      expect(castopod.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['podcasts'],
        handle: 'alice',
      }
      const expected = 'https://example.com/podcasts/@alice/feed.xml'

      expect(castopod.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        handle: 'alice',
      }
      const expected = 'http://example.org/@alice/feed.xml'

      expect(castopod.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a podcast with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        handle: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice/feed.xml',
        hint: { key: 'castopod:podcast' },
      }

      expect(castopod.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed at the origin of a podcast page', () => {
      const value = 'https://example.com/@alice/episodes'
      const expected = 'https://example.com/@alice/feed.xml'
      const feedUrl = castopod
        .forSite(value)
        ?.getFeedUrl('podcast', { values: { handle: 'alice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/@alice'
      const expected = 'http://example.org/@alice/feed.xml'
      const feedUrl = castopod
        .forSite(value)
        ?.getFeedUrl('podcast', { values: { handle: 'alice' } })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a podcast feed over http', () => {
      const value = 'http://example.com/@alice/feed.xml'

      expect(castopod.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
