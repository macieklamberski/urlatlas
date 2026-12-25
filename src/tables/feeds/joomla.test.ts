import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { joomla } from './joomla.js'

const feedValues: Array<string> = [
  'https://example.com/?format=feed&type=rss',
  'https://example.com/news?format=feed&type=atom',
  'https://example.com/index.php?option=com_content&view=category&id=8&format=feed&type=rss',
]

describe('joomla', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(joomla.getFeedHint(value)).toBeUndefined()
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

      expect(joomla.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a view', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'news',
      }
      const expected = 'https://example.com/news?format=feed&type=atom'

      expect(joomla.getFeedUrl('view', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should write a colon in a routing value as is', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        view: 'category',
        id: '8:news',
      }
      const expected =
        'https://example.com/index.php?format=feed&type=rss&option=com_content&view=category&id=8:news'

      expect(joomla.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a view in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        page: 'announcements.html',
      }
      const expected = 'https://example.com/blog/announcements.html?format=feed&type=rss'

      expect(joomla.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should keep the trailing slash of a view path that ends in one', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['news'],
      }
      const expected = 'https://example.com/news/?format=feed&type=rss'

      expect(joomla.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of the home page', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/?format=feed&type=atom'

      expect(joomla.getFeedUrl('view', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        page: 'blog',
      }
      const expected = 'http://example.org/blog?format=feed&type=rss'

      expect(joomla.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should pass the routing query of a view without friendly URLs', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        view: 'category',
        id: '8',
      }
      const expected =
        'https://example.com/index.php?format=feed&type=rss&option=com_content&view=category&id=8'

      expect(joomla.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should pass the routing query into the Atom feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        view: 'category',
        id: '8',
      }
      const expected =
        'https://example.com/index.php?format=feed&type=atom&option=com_content&view=category&id=8'

      expect(joomla.getFeedUrl('view', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should leave out a value that is no routing pair', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: 'index.php',
        option: 'com_content',
        limitstart: '10',
      }
      const expected = 'https://example.com/index.php?format=feed&type=rss&option=com_content'

      expect(joomla.getFeedUrl('view', { values: value, format: 'rss' })).toBe(expected)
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

      expect(joomla.getFeedEntry('view', { values: value, format: 'rss' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed under a page passed for a page', () => {
      const value = 'https://example.com/news'
      const params = { page: 'news' }
      const expected = 'https://example.com/news?format=feed&type=atom'
      const pageFeeds = joomla.forSite(value)

      expect(pageFeeds?.getFeedUrl('view', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a view feed over http', () => {
      const value = 'http://example.com/news?format=feed&type=rss'

      expect(joomla.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
