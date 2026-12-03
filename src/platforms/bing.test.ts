import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bing } from './bing.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.bing.com/search?q=rss&format=rss', { key: 'bing:search' }],
  ['https://www.bing.com/search?format=rss&q=rss', { key: 'bing:search' }],
  ['https://bing.com/search?q=rss&format=rss', { key: 'bing:search' }],
  ['https://cn.bing.com/search?q=rss&format=rss', { key: 'bing:search' }],
  ['http://www.bing.com/search?q=rss&format=rss', { key: 'bing:search' }],
  ['https://www.bing.com/search?q=site:github.io%20c%2B%2B&format=rss', { key: 'bing:search' }],
  ['https://www.bing.com/news/search?q=rss&format=rss', { key: 'bing:news' }],
  ['https://cn.bing.com/news/search?q=rss&format=rss', { key: 'bing:news' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.bing.com/search?q=rss&format=rss', 'https://www.bing.com/search?format=rss&q=rss'],
  ['https://bing.com/search?q=rss&format=rss', 'https://bing.com/search?format=rss&q=rss'],
  ['https://cn.bing.com/search?q=rss&format=rss', 'https://cn.bing.com/search?format=rss&q=rss'],
  [
    'https://www.bing.com/news/search?q=rss&format=rss',
    'https://www.bing.com/news/search?q=rss&format=rss',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.bing.com/search?q=feedscout&form=QBLH',
    'search',
    { host: 'www.bing.com', query: 'feedscout', scheme: 'https' },
  ],
  [
    'https://bing.com/search?q=feedscout',
    'search',
    { host: 'bing.com', query: 'feedscout', scheme: 'https' },
  ],
  [
    'https://www.bing.com/search?q=site%3Agithub.io+rss',
    'search',
    { host: 'www.bing.com', query: 'site:github.io rss', scheme: 'https' },
  ],
  [
    'https://www.bing.com/news/search?q=rss&FORM=HDRSC6',
    'news',
    { host: 'www.bing.com', query: 'rss', scheme: 'https' },
  ],
  [
    'https://www.bing.com/search?q=feedscout',
    'search',
    { host: 'www.bing.com', query: 'feedscout', scheme: 'https' },
  ],
  [
    'https://www.bing.com/search?q=site%3Agithub.io+c%2B%2B',
    'search',
    { host: 'www.bing.com', query: 'site:github.io c++', scheme: 'https' },
  ],
  [
    'https://cn.bing.com/news/search?q=rss',
    'news',
    { host: 'cn.bing.com', query: 'rss', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.bing.com/Search?q=feedscout',
    'search',
    { host: 'www.bing.com', query: 'feedscout', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.bing.com/search?form=QBLH',
  'https://www.bing.com/images/search?q=cat',
  'https://www.bing.com/',
  'https://example.com/search?q=feedscout',
  'not-a-url',
]

describe('bing', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bing.feeds.readUrl(value)

      expect(bing.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a search page', () => {
      const value = 'https://www.bing.com/search?q=rss'

      expect(bing.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news search page', () => {
      const value = 'https://www.bing.com/news/search?q=rss'

      expect(bing.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search feed without a query', () => {
      const value = 'https://www.bing.com/search?format=rss'

      expect(bing.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search in another format', () => {
      const value = 'https://www.bing.com/search?q=rss&format=atom'

      expect(bing.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an image search', () => {
      const value = 'https://www.bing.com/images/search?q=rss&format=rss'

      expect(bing.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another Bing subdomain', () => {
      const value = 'https://www2.bing.com/search?q=rss&format=rss'

      expect(bing.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search feed path on another host', () => {
      const value = 'https://example.com/search?q=rss&format=rss'

      expect(bing.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the search feed on the host of a search page', () => {
      const value = 'https://www.bing.com/search?q=feedscout&form=QBLH'
      const params = { query: 'rss' }
      const expected = 'https://www.bing.com/search?format=rss&q=rss'
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })

    it('should build the news search feed on the host of a page', () => {
      const value = 'https://www.bing.com/'
      const params = { query: 'rss' }
      const expected = 'https://www.bing.com/news/search?q=rss&format=rss'
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params })).toBe(expected)
    })

    it('should keep the apex host of a page', () => {
      const value = 'https://bing.com/search?q=feedscout'
      const params = { query: 'rss' }
      const expected = 'https://bing.com/search?format=rss&q=rss'
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })

    it('should keep the cn.bing.com host of a page', () => {
      const value = 'https://cn.bing.com/news/search?q=rss'
      const params = { query: 'rss' }
      const expected = 'https://cn.bing.com/news/search?q=rss&format=rss'
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://www.bing.com/search?q=feedscout'
      const params = { query: 'rss' }
      const expected = 'http://www.bing.com/search?format=rss&q=rss'
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })

    it('should encode a space and a plus in the query', () => {
      const value = 'https://www.bing.com/search?q=feedscout'
      const params = { query: 'site:github.io c++' }
      const expected = 'https://www.bing.com/search?format=rss&q=site:github.io%20c%2B%2B'
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })

    it('should encode an ampersand and a hash in the query', () => {
      const value = 'https://www.bing.com/search?q=feedscout'
      const params = { query: 'a&b=c#d' }
      const expected = 'https://www.bing.com/search?format=rss&q=a%26b=c%23d'
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })

    it('should return undefined for the news search feed without a query', () => {
      const value = 'https://www.bing.com/'
      const params = {}
      const pageFeeds = bing.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params })).toBeUndefined()
    })

    it('should return undefined for the search feed without a page', () => {
      const value = { query: 'rss' }

      expect(bing.feeds.getFeedUrl('search', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = bing.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bing])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a search feed already on its main URL', () => {
      const value = 'https://www.bing.com/search?format=rss&q=rss'

      expect(getMainFeedUrl(value, [bing])).toBe(value)
    })

    it('should return undefined for a search page', () => {
      const value = 'https://www.bing.com/search?q=rss'

      expect(getMainFeedUrl(value, [bing])).toBeUndefined()
    })

    it('should return undefined for a search feed path on another host', () => {
      const value = 'https://example.com/search?q=rss&format=rss'

      expect(getMainFeedUrl(value, [bing])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.bing.com/Search?q=feedscout'
      const page = bing.pages.readUrl(value)

      expect(page?.key).toBe('search')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bing.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bing.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = bing.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
