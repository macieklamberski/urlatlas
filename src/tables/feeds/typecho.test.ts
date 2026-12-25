import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../../types.js'
import { typecho } from './typecho.js'

const feedValues = [
  'https://example.com/feed/',
  'https://example.com/feed/atom/',
  'https://example.com/index.php/feed/atom/comments/',
  'https://example.com/feed/archives/13/',
]

describe('typecho', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(typecho.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/'

      expect(typecho.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS 1.0 posts feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/rss/'

      expect(typecho.getFeedUrl('posts', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom posts feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/atom/'

      expect(typecho.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS comments feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/comments/'

      expect(typecho.getFeedUrl('comments', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS 1.0 comments feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/rss/comments/'

      expect(typecho.getFeedUrl('comments', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom comments feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/atom/comments/'

      expect(typecho.getFeedUrl('comments', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a page whose path ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        directory: 'archives/13',
      }
      const expected = 'https://example.com/feed/archives/13/'

      expect(typecho.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a page whose path ends without a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'archives/13.html',
      }
      const expected = 'https://example.com/feed/archives/13.html'

      expect(typecho.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS 1.0 feed of a page whose path ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        directory: 'archives/13',
      }
      const expected = 'https://example.com/feed/rss/archives/13/'

      expect(typecho.getFeedUrl('page', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom feed of a page whose path ends without a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'archives/13.html',
      }
      const expected = 'https://example.com/feed/atom/archives/13.html'

      expect(typecho.getFeedUrl('page', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a space in a page path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'archives/hello world.html',
      }
      const expected = 'https://example.com/feed/archives/hello%20world.html'

      expect(typecho.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS posts feed with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/blog/feed/', 'https://example.com/blog/index.php/feed/'],
        hint: { key: 'typecho:posts', format: 'rss' },
      }

      expect(typecho.getFeedSpellings('posts', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the RSS 1.0 comments feed with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/blog/feed/rss/comments/',
          'https://example.com/blog/index.php/feed/rss/comments/',
        ],
        hint: { key: 'typecho:comments', format: 'rdf' },
      }

      expect(typecho.getFeedSpellings('comments', { values: value, format: 'rdf' })).toEqual(
        expected,
      )
    })

    it('should return the RSS feed of a page ending in a slash with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        directory: 'archives/13',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/blog/feed/archives/13/',
          'https://example.com/blog/index.php/feed/archives/13/',
        ],
        hint: { key: 'typecho:page', format: 'rss' },
      }

      expect(typecho.getFeedSpellings('page', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the Atom feed of a page ending without a slash with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        path: 'archives/13.html',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/blog/feed/atom/archives/13.html',
          'https://example.com/blog/index.php/feed/atom/archives/13.html',
        ],
        hint: { key: 'typecho:page', format: 'atom' },
      }

      expect(typecho.getFeedSpellings('page', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed under the origin of the page', () => {
      const value = 'http://example.org/archives/13/'
      const expected: FeedSpellings = {
        uri: ['http://example.org/feed/', 'http://example.org/index.php/feed/'],
        hint: { key: 'typecho:posts', format: 'rss' },
      }
      const posts = typecho.forSite(value)?.getFeedSpellings('posts', { format: 'rss' })

      expect(posts).toEqual(expected)
    })

    it('should build the posts feed under a root the caller passes', () => {
      const value = 'http://example.org/blog/archives/13/'
      const params = {
        scheme: 'http',
        host: 'example.org',
        base: ['blog'],
      }
      const expected = 'http://example.org/blog/feed/atom/'
      const feedUrl = typecho
        .forSite(value)
        ?.getFeedUrl('posts', { values: params, format: 'atom' })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(typecho.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
