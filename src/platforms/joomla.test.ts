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
      const value = { root: 'https://example.com/news/' }
      const expected = 'https://example.com/news?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a view', () => {
      const value = { root: 'https://example.com/news/' }
      const expected = 'https://example.com/news?format=feed&type=atom'

      expect(joomla.feeds.getFeedUrl('view', value, 'atom')).toBe(expected)
    })

    it('should keep the trailing slash of a view path written with two', () => {
      const value = { root: 'https://example.com/news//' }
      const expected = 'https://example.com/news/?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org/blog/' }
      const expected = 'http://example.org/blog?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should pass the routing query of a view without friendly URLs', () => {
      const value = {
        root: 'https://example.com/index.php/',
        query: 'option=com_content&view=category&id=8',
      }
      const expected =
        'https://example.com/index.php?format=feed&id=8&option=com_content&type=rss&view=category'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should pass the routing query into the Atom feed', () => {
      const value = {
        root: 'https://example.com/index.php/',
        query: 'option=com_content&view=category&id=8',
      }
      const expected =
        'https://example.com/index.php?format=feed&id=8&option=com_content&type=atom&view=category'

      expect(joomla.feeds.getFeedUrl('view', value, 'atom')).toBe(expected)
    })

    it('should build the feed without a query for an empty routing query', () => {
      const value = {
        root: 'https://example.com/index.php/',
        query: '',
      }
      const expected = 'https://example.com/index.php?format=feed&type=rss'

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the view feed without a root', () => {
      const value = { query: 'option=com_content' }

      expect(joomla.feeds.getFeedUrl('view', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a view with its hint and format', () => {
      const value = { root: 'https://example.com/news/' }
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

  describe('forUrl', () => {
    it('should build the feed under a root passed for a page', () => {
      const value = 'https://example.com/news'
      const params = { root: 'https://example.com/news/' }
      const expected = 'https://example.com/news?format=feed&type=atom'
      const pageFeeds = joomla.feeds.forUrl(value)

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
