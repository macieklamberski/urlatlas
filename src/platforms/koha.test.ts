import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase } from './cases.js'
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
    'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?q=water&count=50&sort_by=acqdate_dsc&format=rss2',
    'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?count=50&format=rss&q=water&sort_by=acqdate_dsc',
  ],
  [
    'http://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12',
    'https://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12',
  ],
  [
    'http://example.kohacatalog.com/cgi-bin/koha/opac-news-rss.pl',
    'https://example.kohacatalog.com/cgi-bin/koha/opac-news-rss.pl',
  ],
]

describe('koha', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(koha.feeds.getFeedHint(value)).toEqual(expected)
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
      const expected = 'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss'

      expect(koha.feeds.getFeedUrl('search', value)).toBe(expected)
    })

    it('should return undefined for the search feed without a host', () => {
      const value = {}

      expect(koha.feeds.getFeedUrl('search', value)).toBeUndefined()
    })

    it('should build the feed of a list', () => {
      const value = {
        root: 'https://example.org',
        shelfNumber: '12',
      }
      const expected =
        'https://example.org/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12'

      expect(koha.feeds.getFeedUrl('list', value)).toBe(expected)
    })

    it('should build the feed of a list of an install under a base path', () => {
      const value = {
        root: 'https://example.org/opac',
        shelfNumber: '12',
      }
      const expected =
        'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12'

      expect(koha.feeds.getFeedUrl('list', value)).toBe(expected)
    })

    it('should return undefined for the list feed without a shelf number', () => {
      const value = { root: 'https://example.org' }

      expect(koha.feeds.getFeedUrl('list', value)).toBeUndefined()
    })

    it('should build the comments feed', () => {
      const value = { root: 'https://example.org' }
      const expected = 'https://example.org/cgi-bin/koha/opac-showreviews.pl?format=rss'

      expect(koha.feeds.getFeedUrl('comments', value)).toBe(expected)
    })

    it('should build the news feed', () => {
      const value = { root: 'https://example.org' }
      const expected = 'https://example.org/cgi-bin/koha/opac-news-rss.pl'

      expect(koha.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should drop one trailing slash from the root', () => {
      const value = { root: 'https://example.org/' }
      const expected = 'https://example.org/cgi-bin/koha/opac-news-rss.pl'

      expect(koha.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should keep the doubled slash of a root printed with one', () => {
      const value = { root: 'https://example.org//' }
      const expected = 'https://example.org//cgi-bin/koha/opac-news-rss.pl'

      expect(koha.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should return undefined for the news feed without a root', () => {
      const value = {}

      expect(koha.feeds.getFeedUrl('news', value)).toBeUndefined()
    })

    it('should return undefined for the list feed of a shelf number that is not digits', () => {
      const value = {
        root: 'https://example.org',
        shelfNumber: 'favourites',
      }

      expect(koha.feeds.getFeedUrl('list', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the search feed as rss and as rss2', () => {
      const value = {
        scheme: 'https',
        host: 'example.kohacatalog.com',
      }
      const expected: FeedEntry = {
        uri: [
          'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss',
          'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss2',
        ],
        hint: { key: 'koha:search' },
      }

      expect(koha.feeds.getFeedSpellings('search', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the news feed at the origin of a page on a custom domain', () => {
      const value = 'https://example.org/cgi-bin/koha/opac-main.pl'
      const expected = 'https://example.org/cgi-bin/koha/opac-news-rss.pl'
      const pageFeeds = koha.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the list feed under a root passed for a page', () => {
      const value = 'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?op=view&shelfnumber=12'
      const params = {
        root: 'https://example.org/opac/',
        shelfNumber: '12',
      }
      const expected =
        'https://example.org/opac/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12'
      const pageFeeds = koha.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('list', params)).toBe(expected)
    })

    it('should build the search feed under the scheme and host of a page', () => {
      const value = 'http://example.kohacatalog.com/cgi-bin/koha/opac-main.pl'
      const expected = 'http://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss'
      const pageFeeds = koha.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('search')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [koha])).toBe(expected)
    })

    it('should return undefined for a search feed already on its main URL', () => {
      const value =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&idx=ti&q=water&sort_by=relevance'

      expect(getMainFeedUrl(value, [koha])).toBeUndefined()
    })

    it('should return undefined for a search feed over http', () => {
      const value = 'http://example.kohacatalog.com/cgi-bin/koha/opac-search.pl?format=rss&q=water'

      expect(getMainFeedUrl(value, [koha])).toBeUndefined()
    })

    it('should return undefined for a list feed already on its main URL', () => {
      const value =
        'https://example.kohacatalog.com/cgi-bin/koha/opac-shelves.pl?op=view&rss=1&shelfnumber=12'

      expect(getMainFeedUrl(value, [koha])).toBeUndefined()
    })

    it('should return undefined for a comments feed already on its main URL', () => {
      const value = 'https://example.kohacatalog.com/cgi-bin/koha/opac-showreviews.pl?format=rss'

      expect(getMainFeedUrl(value, [koha])).toBeUndefined()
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
})
