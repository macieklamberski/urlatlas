import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { drupal } from './drupal.js'

const feedValues: Array<string> = [
  'https://example.com/rss.xml',
  'https://example.com/site/rss.xml',
  'https://example.com/taxonomy/term/332/feed',
  'https://example.com/taxonomy/term/17/all/feed',
  'https://example.com/blog/1/feed',
]

describe('drupal', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(drupal.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a site under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.xml'

      expect(drupal.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.xml'

      expect(drupal.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/rss.xml'

      expect(drupal.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/rss.xml'

      expect(drupal.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        termId: '332',
      }
      const expected = 'https://example.com/taxonomy/term/332/feed'

      expect(drupal.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic at a depth', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['en'],
        termId: '17',
        depth: 'all',
      }
      const expected = 'https://example.com/en/taxonomy/term/17/all/feed'

      expect(drupal.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of the blog of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        userId: '1',
      }
      const expected = 'https://example.com/blog/1/feed'

      expect(drupal.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a site with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/site/rss.xml',
        hint: { key: 'drupal:site' },
      }

      expect(drupal.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed at the origin of a page', () => {
      const value = 'https://example.com/node/1'
      const expected = 'https://example.com/rss.xml'
      const feedUrl = drupal.forSite(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/rss.xml'
      const feedUrl = drupal.forSite(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed under a base passed for a page', () => {
      const value = 'https://example.com/site/node/1'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/rss.xml'
      const feedUrl = drupal.forSite(value)?.getFeedUrl('site', { values: params })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/rss.xml'

      expect(drupal.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
