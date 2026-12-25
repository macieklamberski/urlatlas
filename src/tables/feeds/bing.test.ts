import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { bing } from './bing.js'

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

describe('bing', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bing, [value, expected], false)
    })

    it('should return undefined for a search page', () => {
      const value = 'https://www.bing.com/search?q=rss'

      expect(bing.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news search page', () => {
      const value = 'https://www.bing.com/news/search?q=rss'

      expect(bing.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search feed without a query', () => {
      const value = 'https://www.bing.com/search?format=rss'

      expect(bing.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search in another format', () => {
      const value = 'https://www.bing.com/search?q=rss&format=atom'

      expect(bing.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an image search', () => {
      const value = 'https://www.bing.com/images/search?q=rss&format=rss'

      expect(bing.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another Bing subdomain', () => {
      const value = 'https://www2.bing.com/search?q=rss&format=rss'

      expect(bing.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a search feed path on another host', () => {
      const value = 'https://example.com/search?q=rss&format=rss'

      expect(bing.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the search feed on the host of a search page', () => {
      const value = 'https://www.bing.com/search?q=feedscout&form=QBLH'
      const params = { query: 'rss' }
      const expected = 'https://www.bing.com/search?format=rss&q=rss'
      const pageFeeds = bing.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })

    it('should build the news search feed on the host of a page', () => {
      const value = 'https://www.bing.com/'
      const params = { query: 'rss' }
      const expected = 'https://www.bing.com/news/search?q=rss&format=rss'
      const pageFeeds = bing.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params })).toBe(expected)
    })

    it('should keep the apex host of a page', () => {
      const value = 'https://bing.com/search?q=feedscout'
      const params = { query: 'rss' }
      const expected = 'https://bing.com/search?format=rss&q=rss'
      const pageFeeds = bing.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })

    it('should keep the cn.bing.com host of a page', () => {
      const value = 'https://cn.bing.com/news/search?q=rss'
      const params = { query: 'rss' }
      const expected = 'https://cn.bing.com/news/search?q=rss&format=rss'
      const pageFeeds = bing.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://www.bing.com/search?q=feedscout'
      const params = { query: 'rss' }
      const expected = 'http://www.bing.com/search?format=rss&q=rss'
      const pageFeeds = bing.forSite(value)

      expect(pageFeeds?.getFeedUrl('search', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(bing, [value, expected], false)
    })

    it('should keep a search feed already on its main URL', () => {
      const value = 'https://www.bing.com/search?format=rss&q=rss'

      expect(bing.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a search page', () => {
      const value = 'https://www.bing.com/search?q=rss'

      expect(bing.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a search feed path on another host', () => {
      const value = 'https://example.com/search?q=rss&format=rss'

      expect(bing.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
