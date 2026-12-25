import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { publii } from './publii.js'

const feedValues: Array<string> = [
  'https://example.com/feed.xml',
  'https://example.com/feed.json',
  'https://example.com/blog/feed.xml',
]

describe('publii', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(publii.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the atom feed under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed.xml'

      expect(publii.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the json feed under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed.json'

      expect(publii.getFeedUrl('posts', { values: value, format: 'json' })).toBe(expected)
    })

    it('should build the feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed.json'

      expect(publii.getFeedUrl('posts', { values: value, format: 'json' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/feed.json'

      expect(publii.getFeedUrl('posts', { values: value, format: 'json' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the atom feed with its format in the hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/blog/feed.xml',
        hint: { key: 'publii:posts', format: 'atom' },
      }

      expect(publii.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(expected)
    })

    it('should return the json feed with its format in the hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/blog/feed.json',
        hint: { key: 'publii:posts', format: 'json' },
      }

      expect(publii.getFeedEntry('posts', { values: value, format: 'json' })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the atom feed at the origin of a page', () => {
      const value = 'https://example.com/about.html'
      const expected = 'https://example.com/feed.xml'
      const feedUrl = publii.forSite(value)?.getFeedUrl('posts', { format: 'atom' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the json feed at the origin of a page', () => {
      const value = 'https://example.com/about.html'
      const expected = 'https://example.com/feed.json'
      const feedUrl = publii.forSite(value)?.getFeedUrl('posts', { format: 'json' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/blog/post.html'
      const expected = 'http://example.org/feed.xml'
      const feedUrl = publii.forSite(value)?.getFeedUrl('posts', { format: 'atom' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed under the root given for a page', () => {
      const value = 'https://example.com/blog/post.html'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed.xml'
      const feedUrl = publii.forSite(value)?.getFeedUrl('posts', { values: params, format: 'atom' })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed over http', () => {
      const value = 'http://example.com/feed.xml'

      expect(publii.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
