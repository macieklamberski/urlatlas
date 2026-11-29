import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { spip } from './spip.js'

const feedValues: Array<string> = [
  'https://example.com/spip.php?page=backend',
  'https://example.com/spip.php?page=backend&id_rubrique=3',
  'https://example.com/spip.php?page=comments-rss&id_article=5',
]

describe('spip', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(spip.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the articles feed of a site under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/spip.php?page=backend'

      expect(spip.feeds.getFeedUrl('articles', value)).toBe(expected)
    })

    it('should build the articles feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/spip.php?page=backend'

      expect(spip.feeds.getFeedUrl('articles', value)).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/spip.php?page=backend'

      expect(spip.feeds.getFeedUrl('articles', value)).toBe(expected)
    })

    it('should return undefined for the articles feed without a host', () => {
      const value = {}

      expect(spip.feeds.getFeedUrl('articles', value)).toBeUndefined()
    })

    it('should build the comments feed of an article', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '5',
      }
      const expected = 'https://example.com/spip.php?page=comments-rss&id_article=5'

      expect(spip.feeds.getFeedUrl('article-comments', value)).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '3',
      }
      const expected = 'https://example.com/spip.php?page=backend&id_rubrique=3'

      expect(spip.feeds.getFeedUrl('section', value)).toBe(expected)
    })

    it('should build the feed of a keyword', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '9',
      }
      const expected = 'https://example.com/spip.php?page=backend&id_mot=9'

      expect(spip.feeds.getFeedUrl('keyword', value)).toBe(expected)
    })

    it('should build the feed of an author', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '2',
      }
      const expected = 'https://example.com/spip.php?page=backend&id_auteur=2'

      expect(spip.feeds.getFeedUrl('author', value)).toBe(expected)
    })

    it('should return undefined for the section feed without an id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(spip.feeds.getFeedUrl('section', value)).toBeUndefined()
    })

    it('should return undefined for the section feed without a host', () => {
      const value = { id: '3' }

      expect(spip.feeds.getFeedUrl('section', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a section with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '3',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/spip.php?page=backend&id_rubrique=3',
        hint: { key: 'spip:section' },
      }

      expect(spip.feeds.getFeedEntry('section', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the articles feed at the origin of a page', () => {
      const value = 'https://example.com/spip.php?article5'
      const expected = 'https://example.com/spip.php?page=backend'
      const pageFeeds = spip.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('articles')).toBe(expected)
    })

    it('should build the articles feed under a root passed for a page', () => {
      const value = 'https://example.com/site/spip.php?article5'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/spip.php?page=backend'
      const pageFeeds = spip.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('articles', params)).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an articles feed over http', () => {
      const value = 'http://example.com/spip.php?page=backend'

      expect(getMainFeedUrl(value, [spip])).toBeUndefined()
    })
  })
})
