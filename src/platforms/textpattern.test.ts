import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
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
      expect(textpattern.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/rss'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should build the Atom posts feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/atom'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should build the posts feed under a root with a site path', () => {
      const value = { root: 'https://example.com/blog/' }
      const expected = 'https://example.com/blog/atom'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org/blog' }
      const expected = 'http://example.org/blog/rss'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the posts feed without a root', () => {
      const value = {}

      expect(textpattern.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })

    it('should build the RSS feed of a section', () => {
      const value = {
        root: 'https://example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/rss?section=articles'

      expect(textpattern.feeds.getFeedUrl('section', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a section', () => {
      const value = {
        root: 'https://example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/atom?section=articles'

      expect(textpattern.feeds.getFeedUrl('section', value, 'atom')).toBe(expected)
    })

    it('should encode a non-ASCII section', () => {
      const value = {
        root: 'https://example.com',
        section: 'été',
      }
      const expected = 'https://example.com/rss?section=%C3%A9t%C3%A9'

      expect(textpattern.feeds.getFeedUrl('section', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the section feed without a section', () => {
      const value = { root: 'https://example.com' }

      expect(textpattern.feeds.getFeedUrl('section', value, 'rss')).toBeUndefined()
    })

    it('should build the RSS feed of a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'news',
      }
      const expected = 'https://example.com/rss?category=news'

      expect(textpattern.feeds.getFeedUrl('category', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'news',
      }
      const expected = 'https://example.com/atom?category=news'

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should encode the spaces of a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'hope for the future',
      }
      const expected = 'https://example.com/atom?category=hope%20for%20the%20future'

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should encode an ampersand in a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'r&d',
      }
      const expected = 'https://example.com/atom?category=r%26d'

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = { root: 'https://example.com' }

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS posts feed with its hint and format', () => {
      const value = { root: 'https://example.com' }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss',
        hint: {
          key: 'textpattern:posts',
          format: 'rss',
        },
      }

      expect(textpattern.feeds.getFeedEntry('posts', value, 'rss')).toEqual(expected)
    })

    it('should return the Atom feed of a section with its hint and format', () => {
      const value = {
        root: 'https://example.com',
        section: 'articles',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/atom?section=articles',
        hint: {
          key: 'textpattern:section',
          format: 'atom',
        },
      }

      expect(textpattern.feeds.getFeedEntry('section', value, 'atom')).toEqual(expected)
    })

    it('should return the RSS feed of a category with its hint and format', () => {
      const value = {
        root: 'https://example.com',
        category: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss?category=news',
        hint: {
          key: 'textpattern:category',
          format: 'rss',
        },
      }

      expect(textpattern.feeds.getFeedEntry('category', value, 'rss')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const expected = 'https://example.com/rss'
      const pageFeeds = textpattern.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', {}, 'rss')).toBe(expected)
    })

    it('should build the section feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const params = { section: 'articles' }
      const expected = 'https://example.com/atom?section=articles'
      const pageFeeds = textpattern.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('section', params, 'atom')).toBe(expected)
    })

    it('should build the posts feed under a root passed for a page', () => {
      const value = 'https://example.com/blog/articles/1/welcome'
      const params = { root: 'https://example.com/blog' }
      const expected = 'https://example.com/blog/atom'
      const pageFeeds = textpattern.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/rss'

      expect(getMainFeedUrl(value, [textpattern])).toBeUndefined()
    })
  })
})
