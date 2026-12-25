import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { shaarli } from './shaarli.js'

const feedValues: Array<string> = [
  'https://example.com/feed/rss',
  'https://example.com/feed/atom',
  'https://example.com/?do=rss',
  'https://example.com/links/feed/rss',
  'https://example.com/links/?do=rss',
]

describe('shaarli', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(shaarli.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the rss feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/rss'

      expect(shaarli.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the atom feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/atom'

      expect(shaarli.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the rss feed under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected = 'https://example.com/links/feed/rss'

      expect(shaarli.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the atom feed under a base with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/links/feed/atom',
        hint: { key: 'shaarli:posts', format: 'atom' },
      }

      expect(shaarli.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the rss feed under /feed/rss and under the legacy query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/feed/rss', 'https://example.com/?do=rss'],
        hint: { key: 'shaarli:posts', format: 'rss' },
      }

      expect(shaarli.getFeedSpellings('posts', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return both rss spellings under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/links/feed/rss', 'https://example.com/links/?do=rss'],
        hint: { key: 'shaarli:posts', format: 'rss' },
      }

      expect(shaarli.getFeedSpellings('posts', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the atom feed under its one spelling', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/links/feed/atom',
        hint: { key: 'shaarli:posts', format: 'atom' },
      }

      expect(shaarli.getFeedSpellings('posts', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the atom feed with its hint at the origin of a page', () => {
      const value = 'https://example.com/?searchtags=web'
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/atom',
        hint: { key: 'shaarli:posts', format: 'atom' },
      }
      const pageFeeds = shaarli.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { format: 'atom' })).toEqual(expected)
    })

    it('should keep the http scheme of the page in both rss spellings', () => {
      const value = 'http://example.com/?searchtags=web'
      const expected: FeedSpellings = {
        uri: ['http://example.com/feed/rss', 'http://example.com/?do=rss'],
        hint: { key: 'shaarli:posts', format: 'rss' },
      }
      const pageFeeds = shaarli.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for the legacy rss feed over http', () => {
      const value = 'http://example.com/?do=rss'

      expect(shaarli.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
