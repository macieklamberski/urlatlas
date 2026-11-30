import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { joomla } from './joomla.js'

const feedValues: Array<string> = [
  'https://example.com/?format=feed&type=rss',
  'https://example.com/news?format=feed&type=atom',
  'https://example.com/index.php?option=com_content&view=category&id=8&format=feed&type=rss',
]

describe('joomla', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(joomla.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a view', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
      }
      const expected = 'https://example.com/news?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a view', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
      }
      const expected = 'https://example.com/news?format=feed&type=atom'

      expect(joomla.feeds.getFeedUrl('view', value, 'atom')).toBe(expected)
    })

    it('should build the feed of a view in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        page: 'announcements.html',
      }
      const expected = 'https://example.com/blog/announcements.html?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should keep the trailing slash of a view path that ends in one', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['news'],
      }
      const expected = 'https://example.com/news/?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should build the feed of the home page', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/?format=feed&type=atom'

      expect(joomla.feeds.getFeedUrl('view', value, 'atom')).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        page: 'blog',
      }
      const expected = 'http://example.org/blog?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should pass the routing query of a view without friendly URLs', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        query: {
          option: 'com_content',
          view: 'category',
          id: '8',
        },
      }
      const expected =
        'https://example.com/index.php?format=feed&type=rss&option=com_content&view=category&id=8'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should pass the routing query into the Atom feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        query: {
          option: 'com_content',
          view: 'category',
          id: '8',
        },
      }
      const expected =
        'https://example.com/index.php?format=feed&type=atom&option=com_content&view=category&id=8'

      expect(joomla.feeds.getFeedUrl('view', value, 'atom')).toBe(expected)
    })

    it('should return undefined for a query that names the format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
        query: { format: 'raw' },
      }

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for the view feed without a host', () => {
      const value = { query: { option: 'com_content' } }

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a view with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/news?format=feed&type=rss',
        hint: {
          key: 'joomla:view',
          format: 'rss',
        },
      }

      expect(joomla.feeds.getFeedEntry('view', value, 'rss')).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed under a page passed for a page', () => {
      const value = 'https://example.com/news'
      const params = { page: 'news' }
      const expected = 'https://example.com/news?format=feed&type=atom'
      const pageFeeds = joomla.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('view', params, 'atom')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a view feed over http', () => {
      const value = 'http://example.com/news?format=feed&type=rss'

      expect(getMainFeedUrl(value, [joomla])).toBeUndefined()
    })
  })
})
