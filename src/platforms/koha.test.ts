import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { koha } from './koha.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss',
    { key: 'koha:search' },
  ],
  [
    'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&idx=ti&q=water&sort_by=relevance',
    { key: 'koha:search' },
  ],
  [
    'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?q=water&count=50&sort_by=acqdate_dsc&format=rss2',
    { key: 'koha:search' },
  ],
  [
    'https://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber=12',
    { key: 'koha:list' },
  ],
  [
    'https://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12',
    { key: 'koha:list' },
  ],
  [
    'http://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12',
    { key: 'koha:list' },
  ],
  [
    'https://example.kohacatalog.com/cgi-bin/koha/opac-showreviews.pl?format=rss',
    { key: 'koha:comments' },
  ],
  ['https://example.kohacatalog.com/cgi-bin/koha/opac-news-rss.pl', { key: 'koha:news' }],
  ['http://example.kohacatalog.com/cgi-bin/koha/opac-news-rss.pl', { key: 'koha:news' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12',
    'http://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber=12',
  ],
  [
    'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?q=water&count=50&sort_by=acqdate_dsc&format=rss2',
    'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&count=50&sort_by=acqdate_dsc&q=water',
  ],
]

const feedMainUrls = ['http://example.kohacatalog.com/cgi-bin/koha/opac-news-rss.pl']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=water&q=river&idx=kw',
    'search',
    { scheme: 'https', host: 'example.edu', query: { q: ['water', 'river'], idx: 'kw' } },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=water&count=20&offset=40&sort_by=title_az&format=rss',
    'search',
    {
      scheme: 'https',
      host: 'example.edu',
      count: '20',
      offset: '40',
      sort_by: 'title_az',
      format: 'rss',
      query: { q: 'water' },
    },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?limit=itype:BK',
    'search',
    { scheme: 'https', host: 'example.edu', query: { limit: 'itype:BK' } },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?Q=agua',
    'search',
    { scheme: 'https', host: 'example.edu', query: { Q: 'agua' } },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?idx=kw',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'search' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=&idx=kw',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'search' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'search' },
  ],
  [
    'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?op=view&shelfnumber=12',
    'list',
    { scheme: 'https', host: 'example.org', base: ['opac'], shelfNumber: '12' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-shelves.pl?shelfnumber=favourites',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'shelves' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-showreviews.pl',
    'comments',
    { scheme: 'https', host: 'example.edu' },
  ],
  [
    'http://example.edu/cgi-bin/koha/opac-detail.pl?biblionumber=7',
    'opac',
    { scheme: 'http', host: 'example.edu', script: 'detail' },
  ],
  [
    'https://example.edu/cgi-bin/koha/opac-shelves.pl?op=list&public=1',
    'opac',
    { scheme: 'https', host: 'example.edu', script: 'shelves' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=water&COUNT=20&Offset=20&SORT_BY=title_az&Format=rss',
    'search',
    {
      scheme: 'https',
      host: 'example.edu',
      count: '20',
      offset: '20',
      sort_by: 'title_az',
      format: 'rss',
      query: { q: 'water' },
    },
  ],
  [
    'https://example.edu//cgi-bin/koha/opac-search.pl?q=water',
    'search',
    { scheme: 'https', host: 'example.edu', query: { q: 'water' } },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.edu/cgi-bin/koha/mainpage.pl',
  'https://example.edu/opac-main.pl',
  'not-a-url',
]

describe('koha', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(koha, [value, expected], false)
    })

    it('should return undefined for a search page', () => {
      const value = 'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?q=water'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search in a format the table does not hold', () => {
      const value =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?q=water&format=atom'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list page', () => {
      const value =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&shelfnumber=12'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments page', () => {
      const value = 'https://example.kohacatalog.com/cgi-bin/koha/opac-showreviews.pl'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the main page', () => {
      const value = 'https://example.kohacatalog.com/cgi-bin/koha/opac-main.pl'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://kohacatalog.com/cgi-bin/koha/opac-news-rss.pl'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.kohacatalog.com/cgi-bin/koha/opac-showreviews.pl?format=rss'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value =
        'https://opac.example.kohacatalog.com/cgi-bin/koha/opac-showreviews.pl?format=rss'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments feed on a custom domain', () => {
      const value = 'https://example.com/cgi-bin/koha/opac-showreviews.pl?format=rss'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search feed on a custom domain', () => {
      const value = 'https://example.com/cgi-bin/koha/opac-search.pl?q=water&format=rss'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list feed of a shelf number that is not digits', () => {
      const value =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber=favourites'

      expect(koha.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the search feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'example.kohacatalog.com',
      }
      const expected =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&count=50&sort_by=acqdate_dsc'

      expect(koha.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should build the search feed of a search page in a folder with its query', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['opac'],
        query: { q: ['water', 'river'], idx: 'kw' },
      }
      const expected =
        'https://example.org/opac/cgi-bin/koha/opac-search.pl?format=rss&count=50&sort_by=acqdate_dsc&q=water&q=river&idx=kw'

      expect(koha.feeds.getFeedUrl('search', { values: value })).toBe(expected)
    })

    it('should return undefined for the search feed without a host', () => {
      const value = {}

      expect(koha.feeds.getFeedUrl('search', { values: value })).toBeUndefined()
    })

    it('should build the feed of a list', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        shelfNumber: '12',
      }
      const expected =
        'https://example.org/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber=12'

      expect(koha.feeds.getFeedUrl('list', { values: value })).toBe(expected)
    })

    it('should build the feed of a list of an install under a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['opac'],
        shelfNumber: '12',
      }
      const expected =
        'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber=12'

      expect(koha.feeds.getFeedUrl('list', { values: value })).toBe(expected)
    })

    it('should return undefined for the list feed without a shelf number', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }

      expect(koha.feeds.getFeedUrl('list', { values: value })).toBeUndefined()
    })

    it('should build the comments feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/cgi-bin/koha/opac-showreviews.pl?format=rss'

      expect(koha.feeds.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the news feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
      }
      const expected = 'https://example.org/cgi-bin/koha/opac-news-rss.pl'

      expect(koha.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should return undefined for the news feed without a host', () => {
      const value = {}

      expect(koha.feeds.getFeedUrl('news', { values: value })).toBeUndefined()
    })

    it('should return undefined for the list feed of a shelf number that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        shelfNumber: 'favourites',
      }

      expect(koha.feeds.getFeedUrl('list', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the search feed as rss and as rss2', () => {
      const value = {
        scheme: 'https',
        host: 'example.kohacatalog.com',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&count=50&sort_by=acqdate_dsc',
          'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss2&count=50&sort_by=acqdate_dsc',
        ],
        hint: { key: 'koha:search' },
      }

      expect(koha.feeds.getFeedSpellings('search', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the news feed at the origin of a page on a custom domain', () => {
      const value = 'https://example.org/cgi-bin/koha/opac-main.pl'
      const expected = 'https://example.org/cgi-bin/koha/opac-news-rss.pl'
      const pageFeeds = koha.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the list feed under a root passed for a page', () => {
      const value = 'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?op=view&shelfnumber=12'
      const params = {
        scheme: 'https',
        host: 'example.org',
        base: ['opac'],
        shelfNumber: '12',
      }
      const expected =
        'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber=12'
      const pageFeeds = koha.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('list', { values: params })).toBe(expected)
    })

    it('should build the search feed under the scheme and host of a page', () => {
      const value = 'http://example.kohacatalog.com/cgi-bin/koha/opac-main.pl'
      const expected =
        'http://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&count=50&sort_by=acqdate_dsc'
      const pageFeeds = koha.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('search')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(koha, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(koha, [value, value], false)
    })

    it('should keep a search feed already on its main URL', () => {
      const value =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&sort_by=relevance&idx=ti&q=water'

      expect(getMainFeedUrl(value, [koha])).toBe(value)
    })

    it('should keep a search feed over http', () => {
      const value = 'http://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&q=water'

      expect(getMainFeedUrl(value, [koha])).toBe(value)
    })

    it('should keep a list feed already on its main URL', () => {
      const value =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?rss=1&op=view&shelfnumber=12'

      expect(getMainFeedUrl(value, [koha])).toBe(value)
    })

    it('should keep a comments feed already on its main URL', () => {
      const value = 'https://example.kohacatalog.com/cgi-bin/koha/opac-showreviews.pl?format=rss'

      expect(getMainFeedUrl(value, [koha])).toBe(value)
    })

    it('should return undefined for a news feed on a custom domain', () => {
      const value = 'https://example.com/cgi-bin/koha/opac-news-rss.pl'

      expect(getMainFeedUrl(value, [koha])).toBeUndefined()
    })

    it('should return undefined for a list feed of a shelf number that is not digits', () => {
      const value =
        'http://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=favourites'

      expect(getMainFeedUrl(value, [koha])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/cgi-bin/koha/opac-shelves.pl?ShelfNumber=12'
      const options = { base: [] }
      const page = koha.pages.readUrl(value, options)

      expect(page?.key).toBe('list')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      expectRead(koha.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
      const options = { isAnyHost: true }

      expect(koha.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s on any host as the %s page',
        (value, key, params) => {
          expectRead(koha.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
