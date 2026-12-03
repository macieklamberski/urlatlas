import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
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

const pageCases: Array<PageCase> = [
  [
    'https://example.com/plone/search?SearchableText=news',
    'search',
    { scheme: 'https', host: 'example.com', base: ['plone'], query: { SearchableText: 'news' } },
  ],
  [
    'https://example.com/@@search?SearchableText=news&portal_type=News%20Item',
    'search',
    {
      scheme: 'https',
      host: 'example.com',
      query: { SearchableText: 'news', portal_type: 'News Item' },
    },
  ],
  [
    'https://example.com/plone/@@search',
    'search',
    { scheme: 'https', host: 'example.com', base: ['plone'] },
  ],
  ['https://example.com/plone', 'site', { scheme: 'https', host: 'example.com', base: ['plone'] }],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://example.com/@@search/', 'search', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/Search', 'search', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/plone/@@Search',
    'search',
    { scheme: 'https', host: 'example.com', base: ['plone'] },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('plone', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(plone.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 1.0 feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/RSS'

      expect(plone.feeds.getFeedUrl('site', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS 2.0 feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/rss.xml'

      expect(plone.feeds.getFeedUrl('site', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/atom.xml'

      expect(plone.feeds.getFeedUrl('site', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a site under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['agency'],
      }
      const expected = 'https://example.org/agency/rss.xml'

      expect(plone.feeds.getFeedUrl('site', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
      }
      const expected = 'http://example.com/atom.xml'

      expect(plone.feeds.getFeedUrl('site', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(plone.feeds.getFeedUrl('site', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the RSS 1.0 feed of a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        path: ['news', 'region-news'],
      }
      const expected = 'https://example.org/news/region-news/RSS'

      expect(plone.feeds.getFeedUrl('folder', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS 2.0 feed of a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        path: ['news', 'region-news'],
      }
      const expected = 'https://example.org/news/region-news/rss.xml'

      expect(plone.feeds.getFeedUrl('folder', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        path: ['news', 'region-news'],
      }
      const expected = 'https://example.org/news/region-news/atom.xml'

      expect(plone.feeds.getFeedUrl('folder', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the folder feed without a path', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }

      expect(plone.feeds.getFeedUrl('folder', { values: value, format: 'rdf' })).toBeUndefined()
    })

    it('should build the search feed with the query of the search page', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['agency'],
        query: { SearchableText: 'privacy' },
      }
      const expected = 'https://example.org/agency/search_rss?SearchableText=privacy'

      expect(plone.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should keep the colon of a query name', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['varietytrials'],
        query: { 'Subject:list': 'Variety' },
      }
      const expected = 'https://example.org/varietytrials/search_rss?Subject:list=Variety'

      expect(plone.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the search feed without a query', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['agency'],
      }
      const expected = 'https://example.org/agency/search_rss'

      expect(plone.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should return undefined for the search feed without a host', () => {
      const value = { query: { SearchableText: 'privacy' } }

      expect(plone.feeds.getFeedUrl('search', { values: value })).toBeUndefined()
    })

    it('should build the feed of a base given on the table of a page', () => {
      const value = 'https://example.org/agency/@@search?SearchableText=privacy'
      const params = { base: ['agency'] }
      const expected = 'https://example.org/agency/rss.xml'
      const pageFeeds = plone.feeds.forSite(value)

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

      expect(plone.feeds.getFeedEntry('search', { values: value })).toEqual(expected)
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

      expect(plone.feeds.getFeedEntry('site', { values: value, format: 'rdf' })).toEqual(expected)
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

      expect(plone.feeds.getFeedEntry('folder', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [plone])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = plone.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(plone.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read the portal URL with a trailing slash as the site under its base', () => {
      const value = 'https://example.org/agency/'
      const options = {
        isAnyHost: true,
        base: ['agency'],
      }
      const page = plone.pages.readUrl(value, options)

      expect(page?.key).toBe('site')
    })

    it('should not read a view below the portal as the site under its base', () => {
      const value = 'https://example.org/agency/folder_contents'
      const options = {
        isAnyHost: true,
        base: ['agency'],
      }

      expect(plone.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const options = { isAnyHost: true }
        const page: UrlMatch<string, UrlRow> | undefined = plone.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
