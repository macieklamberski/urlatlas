import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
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
    { root: 'https://example.com/plone' },
  ],
  ['https://example.com/plone/@@search', 'search', { root: 'https://example.com/plone' }],
  ['https://example.com/@@search/', 'search', { root: 'https://example.com' }],
  ['https://example.com/Search', 'search', { root: 'https://example.com' }],
  ['https://example.com/plone/@@Search', 'search', { root: 'https://example.com/plone' }],
  ['https://example.com/plone', 'site', { root: 'https://example.com/plone' }],
  ['https://example.com/', 'site', { root: 'https://example.com' }],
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
      const value = { root: 'https://example.org' }
      const expected = 'https://example.org/RSS'

      expect(plone.feeds.getFeedUrl('site', value, 'rdf')).toBe(expected)
    })

    it('should build the RSS 2.0 feed of a site', () => {
      const value = { root: 'https://example.org' }
      const expected = 'https://example.org/rss.xml'

      expect(plone.feeds.getFeedUrl('site', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a site', () => {
      const value = { root: 'https://example.org' }
      const expected = 'https://example.org/atom.xml'

      expect(plone.feeds.getFeedUrl('site', value, 'atom')).toBe(expected)
    })

    it('should build the feed of a site under a sub-path', () => {
      const value = { root: 'https://example.org/agency' }
      const expected = 'https://example.org/agency/rss.xml'

      expect(plone.feeds.getFeedUrl('site', value, 'rss')).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.org/agency/' }
      const expected = 'https://example.org/agency/rss.xml'

      expect(plone.feeds.getFeedUrl('site', value, 'rss')).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.com' }
      const expected = 'http://example.com/atom.xml'

      expect(plone.feeds.getFeedUrl('site', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the site feed without a root', () => {
      const value = {}

      expect(plone.feeds.getFeedUrl('site', value, 'rss')).toBeUndefined()
    })

    it('should build the RSS 1.0 feed of a folder', () => {
      const value = { root: 'https://example.org/news/region-news' }
      const expected = 'https://example.org/news/region-news/RSS'

      expect(plone.feeds.getFeedUrl('folder', value, 'rdf')).toBe(expected)
    })

    it('should build the RSS 2.0 feed of a folder', () => {
      const value = { root: 'https://example.org/news/region-news' }
      const expected = 'https://example.org/news/region-news/rss.xml'

      expect(plone.feeds.getFeedUrl('folder', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a folder', () => {
      const value = { root: 'https://example.org/news/region-news' }
      const expected = 'https://example.org/news/region-news/atom.xml'

      expect(plone.feeds.getFeedUrl('folder', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the folder feed without a root', () => {
      const value = {}

      expect(plone.feeds.getFeedUrl('folder', value, 'rdf')).toBeUndefined()
    })

    it('should build the search feed with the query of the search page', () => {
      const value = {
        root: 'https://example.org/agency',
        query: 'SearchableText=privacy',
      }
      const expected = 'https://example.org/agency/search_rss?SearchableText=privacy'

      expect(plone.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should keep the colon of a query name', () => {
      const value = {
        root: 'https://example.org/varietytrials',
        query: 'Subject:list=Variety',
      }
      const expected = 'https://example.org/varietytrials/search_rss?Subject:list=Variety'

      expect(plone.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should build the search feed without a query for an empty query', () => {
      const value = {
        root: 'https://example.org/agency',
        query: '',
      }
      const expected = 'https://example.org/agency/search_rss'

      expect(plone.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should return undefined for the search feed without a root', () => {
      const value = { query: 'SearchableText=privacy' }

      expect(plone.feeds.getFeedUrl('search', value)).toBeUndefined()
    })

    it('should build the feed of a root given on the table of a page', () => {
      const value = 'https://example.org/agency/@@search?SearchableText=privacy'
      const params = { root: 'https://example.org/agency' }
      const expected = 'https://example.org/agency/rss.xml'
      const pageFeeds = plone.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('site', params, 'rss')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the search feed with its hint', () => {
      const value = {
        root: 'https://example.org/agency',
        query: 'SearchableText=privacy',
      }
      const expected: FeedEntry = {
        uri: 'https://example.org/agency/search_rss?SearchableText=privacy',
        hint: { key: 'plone:search' },
      }

      expect(plone.feeds.getFeedEntry('search', value)).toEqual(expected)
    })

    it('should return the RSS 1.0 feed of a site with its hint', () => {
      const value = { root: 'https://example.org' }
      const expected: FeedEntry = {
        uri: 'https://example.org/RSS',
        hint: { key: 'plone:site', format: 'rdf' },
      }

      expect(plone.feeds.getFeedEntry('site', value, 'rdf')).toEqual(expected)
    })

    it('should return the Atom feed of a folder with its hint', () => {
      const value = { root: 'https://example.org/news/region-news' }
      const expected: FeedEntry = {
        uri: 'https://example.org/news/region-news/atom.xml',
        hint: { key: 'plone:folder', format: 'atom' },
      }

      expect(plone.feeds.getFeedEntry('folder', value, 'atom')).toEqual(expected)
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
      const page: UrlMatch<string, UrlRow> | undefined = plone.pages.read(value, options)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(plone.pages.read(value, options)).toBeUndefined()
    })

    it('should read the portal URL with a trailing slash as the site under its root', () => {
      const value = 'https://example.org/agency/'
      const options = { root: 'https://example.org/agency' }
      const page = plone.pages.read(value, options)
      const expected = 'site'

      expect(page?.key).toBe(expected)
    })

    it('should not read a view below the portal as the site under its root', () => {
      const value = 'https://example.org/agency/folder_contents'
      const options = { root: 'https://example.org/agency' }

      expect(plone.pages.read(value, options)).toBeUndefined()
    })
  })
})
