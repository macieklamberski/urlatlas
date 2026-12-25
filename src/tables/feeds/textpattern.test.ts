import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { textpattern } from './textpattern.js'

const feedValues: Array<string> = [
  'https://example.com/rss',
  'https://example.com/atom',
  'https://example.com/rss?section=articles',
  'https://example.com/atom?category=news',
  'https://example.com/blog/rss',
]

describe('textpattern', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(textpattern.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss'

      expect(textpattern.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/atom'

      expect(textpattern.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed under a base with a site path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/atom'

      expect(textpattern.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['blog'],
      }
      const expected = 'http://example.org/blog/rss'

      expect(textpattern.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/rss?section=articles'

      expect(textpattern.getFeedUrl('section', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/atom?section=articles'

      expect(textpattern.getFeedUrl('section', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'news',
      }
      const expected = 'https://example.com/rss?category=news'

      expect(textpattern.getFeedUrl('category', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'news',
      }
      const expected = 'https://example.com/atom?category=news'

      expect(textpattern.getFeedUrl('category', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS posts feed with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss',
        hint: {
          key: 'textpattern:posts',
          format: 'rss',
        },
      }

      expect(textpattern.getFeedEntry('posts', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the Atom feed of a section with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'articles',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/atom?section=articles',
        hint: {
          key: 'textpattern:section',
          format: 'atom',
        },
      }

      expect(textpattern.getFeedEntry('section', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the RSS feed of a category with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss?category=news',
        hint: {
          key: 'textpattern:category',
          format: 'rss',
        },
      }

      expect(textpattern.getFeedEntry('category', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const expected = 'https://example.com/rss'
      const pageFeeds = textpattern.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the section feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const params = { section: 'articles' }
      const expected = 'https://example.com/atom?section=articles'
      const pageFeeds = textpattern.forSite(value)

      expect(pageFeeds?.getFeedUrl('section', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed under a base passed for a page', () => {
      const value = 'https://example.com/blog/articles/1/welcome'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/atom'
      const pageFeeds = textpattern.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/rss'

      expect(textpattern.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
