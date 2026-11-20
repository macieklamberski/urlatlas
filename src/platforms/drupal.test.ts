import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { drupal } from './drupal.js'

const feedValues: Array<string> = [
  'https://example.com/rss.xml',
  'https://example.com/site/rss.xml',
]

describe('drupal', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(drupal.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a site under a root', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.com/' }
      const expected = 'https://example.com/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should build the feed of a site under a root with a base path', () => {
      const value = { root: 'https://example.com/site/' }
      const expected = 'https://example.com/site/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org' }
      const expected = 'http://example.org/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should return undefined for the site feed without a root', () => {
      const value = {}

      expect(drupal.feeds.getFeedUrl('site', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a site with its hint', () => {
      const value = { root: 'https://example.com/site/' }
      const expected: FeedEntry = {
        uri: 'https://example.com/site/rss.xml',
        hint: { key: 'drupal:site' },
      }

      expect(drupal.feeds.getFeedEntry('site', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a page', () => {
      const value = 'https://example.com/node/1'
      const expected = 'https://example.com/rss.xml'
      const feedUrl = drupal.feeds.forUrl(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/rss.xml'
      const feedUrl = drupal.feeds.forUrl(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed under a root passed for a page', () => {
      const value = 'https://example.com/site/node/1'
      const params = { root: 'https://example.com/site/' }
      const expected = 'https://example.com/site/rss.xml'
      const feedUrl = drupal.feeds.forUrl(value)?.getFeedUrl('site', params)

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/rss.xml'

      expect(getMainFeedUrl(value, [drupal])).toBeUndefined()
    })
  })
})
