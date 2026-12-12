import { describe, expect, it } from 'bun:test'
import type { UrlMatch } from 'urlmason'
import type { FeedEntry, FeedUrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { opus } from './opus.js'

const feedValues: Array<string> = [
  'https://example.com/opus4/rss/index/index/searchtype/collection/id/55',
  'https://example.com/rss/index/index/searchtype/simple/query/%2A%3A%2A/doctypefq/article',
]

const feedCases: Array<PageCase> = [
  [
    'https://example.com/opus4/rss/index/index/searchtype/collection/id/55',
    'collection',
    {
      scheme: 'https',
      host: 'example.com',
      base: ['opus4'],
      pairs: ['searchtype', 'collection', 'id', '55'],
    },
  ],
  [
    'https://example.com/rss/index/index/id/112/searchtype/collection',
    'collection',
    { scheme: 'https', host: 'example.com', pairs: ['id', '112', 'searchtype', 'collection'] },
  ],
  [
    'https://example.com/rss/index/index/searchtype/simple/query/%2A%3A%2A/doctypefq/article',
    'search',
    {
      scheme: 'https',
      host: 'example.com',
      pairs: ['searchtype', 'simple', 'query', '*:*', 'doctypefq', 'article'],
    },
  ],
  [
    'https://example.com/rss/index/index/searchtype/simple/query/foo+bar',
    'search',
    { scheme: 'https', host: 'example.com', pairs: ['searchtype', 'simple', 'query', 'foo+bar'] },
  ],
]

// OPUS serves the latest documents of the whole site for each of these, or a 400 without an id.
const refusedFeedValues: Array<string> = [
  'https://example.com/rss/index/index/searchtype/Collection/id/112',
  'https://example.com/rss/index/index/SearchType/collection/id/112',
  'https://example.com/rss/index/index/searchtype/collection/ID/112',
  'https://example.com/rss/index/index/searchtype/simple/Query/thesis',
  'https://example.com/rss/index/index/searchtype/collection/id/latest',
  'https://example.com/rss/index/index/searchtype/series/id/3',
  'https://example.com/rss/index/index/searchtype/collection/id',
  'https://example.com/rss/index/index/doctypefq//searchtype/collection/id/5',
  'https://example.com/rss/index/index',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/opus4/rss/index/index/searchtype/collection/id/55',
    'https://example.com/opus4/rss/index/index/searchtype/collection/id/55',
  ],
  [
    'https://example.com/rss/index/index/searchtype/collection/id/112/rows/10/start/20',
    'https://example.com/rss/index/index/searchtype/collection/id/112',
  ],
  [
    'https://example.com/rss/index/index/searchtype/collection/id/112/sortfield/title/sortorder/asc/browsing/true',
    'https://example.com/rss/index/index/searchtype/collection/id/112',
  ],
  [
    'https://example.com/rss/index/index/id/112/searchtype/collection',
    'https://example.com/rss/index/index/searchtype/collection/id/112',
  ],
  [
    'https://example.com/rss/index/index/yearfq/2011/doctypefq/article/query/%2A%3A%2A/searchtype/simple',
    'https://example.com/rss/index/index/searchtype/simple/query/*:*/doctypefq/article/yearfq/2011',
  ],
  [
    'https://example.com/rss/index/index/searchtype/simple/query/machine+learning',
    'https://example.com/rss/index/index/searchtype/simple/query/machine%20learning',
  ],
  [
    'http://example.com/rss/index/index/searchtype/simple/query/thesis',
    'http://example.com/rss/index/index/searchtype/simple/query/thesis',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/opus4/solrsearch/index/search/searchtype/collection/id/55',
    'collection',
    {
      scheme: 'https',
      host: 'example.com',
      base: ['opus4'],
      pairs: ['searchtype', 'collection', 'id', '55'],
    },
  ],
  [
    'https://example.com/solrsearch/index/search/searchtype/simple/query/thesis/rows/10',
    'search',
    {
      scheme: 'https',
      host: 'example.com',
      pairs: ['searchtype', 'simple', 'query', 'thesis', 'rows', '10'],
    },
  ],
  [
    'https://example.com/opus4/layouts/opus4-zwi2/js/frontdoorutil.js',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['opus4'], layout: 'opus4-zwi2' },
  ],
  [
    'https://example.com/layouts/opus4/js/frontdoorutil.js',
    'asset',
    { scheme: 'https', host: 'example.com', layout: 'opus4' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/solrsearch/index/search/searchtype/latest',
  'https://example.com/solrsearch/index/search',
  'https://example.com/layouts/opus4/js/search.js',
  'https://example.com/solrsearch/index/search/searchtype/Collection/id/112',
  'https://example.com/solrsearch/index/search/SearchType/collection/ID/112',
  'https://example.com/solrsearch/index/search/searchtype/collection/id/abc',
  'https://example.com/solrsearch/index/search/searchtype/series/id/3',
  'https://example.com/solrsearch/index/search/searchtype/simple',
  'https://example.com/solrsearch/index/search/searchtype/simple/query/*:*/yearfq/',
  'https://example.com/solrsearch/index/search/searchtype/simple/query/*:*/yearfq//doctypefq/article/start/0/rows/10',
]

describe('opus', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(opus.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedCases)('should read %s as the %s feed on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const feed: UrlMatch<string, FeedUrlRow> | undefined = opus.feeds.readUrl(value, options)

      expect(feed?.key).toBe(key)
      expect(feed?.values).toEqual(params)
    })

    it.each(refusedFeedValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(opus.feeds.readUrl(value, options)).toBeUndefined()
    })

    it('should read the collection feed under the base given', () => {
      const value = 'https://example.com/opus4/rss/index/index/searchtype/collection/id/55'
      const options = {
        isAnyHost: true,
        base: '/opus4',
      }
      const feed = opus.feeds.readUrl(value, options)

      expect(feed?.key).toBe('collection')
    })

    it('should return undefined for a feed outside the base given', () => {
      const value = 'https://example.com/rss/index/index/searchtype/collection/id/55'
      const options = {
        isAnyHost: true,
        base: '/opus4',
      }

      expect(opus.feeds.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the collection feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['opus4'],
        pairs: ['searchtype', 'collection', 'id', '55'],
      }
      const expected = 'https://example.com/opus4/rss/index/index/searchtype/collection/id/55'

      expect(opus.feeds.getFeedUrl('collection', { values: value })).toBe(expected)
    })

    it('should return undefined for the collection feed without a collection id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        pairs: ['searchtype', 'collection'],
      }

      expect(opus.feeds.getFeedUrl('collection', { values: value })).toBeUndefined()
    })

    it('should drop the paging and sorting pairs and order the rest as the main URL', () => {
      const value =
        'https://example.com/opus4/solrsearch/index/search/searchtype/simple/query/%2A%3A%2A/yearfq/2011/start/0/rows/10/sortfield/score/sortorder/desc/doctypefq/article'
      const expected =
        'https://example.com/opus4/rss/index/index/searchtype/simple/query/*:*/doctypefq/article/yearfq/2011'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })

    it('should keep paging and sorting pairs in uppercase, which OPUS reads as none', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/%2A%3A%2A/Start/0/ROWS/10/SortField/year'
      const expected =
        'https://example.com/rss/index/index/searchtype/simple/query/*:*/ROWS/10/SortField/year/Start/0'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })

    it('should keep the raw plus a page wrote once its pairs are dropped and ordered', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/data/start/0/author_facetfq/Doe%2C+J./rows/10'
      const expected =
        'https://example.com/rss/index/index/searchtype/simple/query/data/author_facetfq/Doe,+J.'
      const page = opus.pages.readUrl(value, { isAnyHost: true })
      const options = {
        values: page?.values,
        rawValues: page?.rawValues,
      }

      expect(opus.feeds.getFeedUrl('search', options)).toBe(expected)
    })

    it('should spell a space in the query as %20', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/data%20mining'
      const expected = 'https://example.com/rss/index/index/searchtype/simple/query/data%20mining'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })

    it('should keep the escaped non-ASCII letters and quote of a query a page wrote', () => {
      const value =
        'https://example.com/solrsearch/index/search/searchtype/simple/query/K%C3%BCnstliche+Intelligenz%22'
      const expected =
        'https://example.com/rss/index/index/searchtype/simple/query/K%C3%BCnstliche+Intelligenz%22'
      const page = opus.pages.readUrl(value, { isAnyHost: true })
      const options = {
        values: page?.values,
        rawValues: page?.rawValues,
      }

      expect(opus.feeds.getFeedUrl('search', options)).toBe(expected)
    })

    it('should encode the stray percent of a malformed query', () => {
      const value = 'https://example.com/solrsearch/index/search/searchtype/simple/query/%E0%A4%A'
      const expected = 'https://example.com/rss/index/index/searchtype/simple/query/%E0%A4%25A'
      const page = opus.pages.readUrl(value, { isAnyHost: true })

      expect(opus.feeds.getFeedUrl('search', { values: page?.values })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the search feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        pairs: ['searchtype', 'simple', 'query', '*:*', 'doctypefq', 'article'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/index/index/searchtype/simple/query/*:*/doctypefq/article',
        hint: { key: 'opus:search', format: 'rss' },
      }

      expect(opus.feeds.getFeedEntry('search', { values: value, format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      const exactRead = opus.feeds.readUrl(value, options)

      expect(opus.feeds.getMainFeedUrl(value, options)).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed on a host not named', () => {
      const value = 'https://example.com/rss/index/index/searchtype/collection/id/112/rows/10'

      expect(opus.feeds.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined from the platform list, which names no host', () => {
      const value = 'https://example.com/rss/index/index/searchtype/collection/id/112/rows/10'

      expect(getMainFeedUrl(value, [opus])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(opus.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(opus.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/opus4/Solrsearch/index/search/searchtype/collection/id/55'
      const options = { isAnyHost: true }
      const page = opus.pages.readUrl(value, options)

      expect(page?.key).toBe('collection')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
