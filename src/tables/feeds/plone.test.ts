import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { plone } from './plone.js'

const feedValues: Array<string> = [
  'https://example.org/RSS',
  'https://example.org/rss.xml',
  'https://example.org/atom.xml',
  'https://example.org/news/region-news/RSS',
  'https://example.org/news/region-news/rss.xml',
  'https://example.org/news/region-news/atom.xml',
  'https://example.org/agency/search_rss?SearchableText=privacy',
  'https://example.org/agency/search_rss',
]

describe('plone', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(plone.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 1.0 feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/RSS'

      expect(plone.getFeedUrl('site', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS 2.0 feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/rss.xml'

      expect(plone.getFeedUrl('site', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/atom.xml'

      expect(plone.getFeedUrl('site', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a site under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['agency'],
      }
      const expected = 'https://example.org/agency/rss.xml'

      expect(plone.getFeedUrl('site', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
      }
      const expected = 'http://example.com/atom.xml'

      expect(plone.getFeedUrl('site', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS 1.0 feed of a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        path: ['news', 'region-news'],
      }
      const expected = 'https://example.org/news/region-news/RSS'

      expect(plone.getFeedUrl('folder', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS 2.0 feed of a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        path: ['news', 'region-news'],
      }
      const expected = 'https://example.org/news/region-news/rss.xml'

      expect(plone.getFeedUrl('folder', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        path: ['news', 'region-news'],
      }
      const expected = 'https://example.org/news/region-news/atom.xml'

      expect(plone.getFeedUrl('folder', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the search feed with the query of the search page', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['agency'],
        query: { SearchableText: 'privacy' },
      }
      const expected = 'https://example.org/agency/search_rss?SearchableText=privacy'

      expect(plone.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the search feed without a query', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['agency'],
      }
      const expected = 'https://example.org/agency/search_rss'

      expect(plone.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the feed of a base given on the table of a page', () => {
      const value = 'https://example.org/agency/@@search?SearchableText=privacy'
      const params = { base: ['agency'] }
      const expected = 'https://example.org/agency/rss.xml'
      const pageFeeds = plone.forSite(value)

      expect(pageFeeds?.getFeedUrl('site', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the search feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['agency'],
        query: { SearchableText: 'privacy' },
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/agency/search_rss?SearchableText=privacy',
        hint: { key: 'plone:search' },
      }

      expect(plone.getFeedEntry('search', { values: value })).toEqual(expected)
    })

    it('should return the RSS 1.0 feed of a site with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/RSS',
        hint: { key: 'plone:site', format: 'rdf' },
      }

      expect(plone.getFeedEntry('site', { values: value, format: 'rdf' })).toEqual(expected)
    })

    it('should return the Atom feed of a folder with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        path: ['news', 'region-news'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/news/region-news/atom.xml',
        hint: { key: 'plone:folder', format: 'atom' },
      }

      expect(plone.getFeedEntry('folder', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s', (value) => {
      expect(plone.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
