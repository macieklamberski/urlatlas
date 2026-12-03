import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bigCartel } from './bigCartel.js'
import type { FeedClaimCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bigcartel.com/products.rss', { key: 'big-cartel:products' }],
  ['http://alice.bigcartel.com/products.rss', { key: 'big-cartel:products' }],
  ['https://ALICE.bigcartel.com/products.rss', { key: 'big-cartel:products' }],
  ['https://alice.bigcartel.com/products.xml', { key: 'big-cartel:products' }],
  ['http://alice.bigcartel.com/products.xml', { key: 'big-cartel:products' }],
]

const pageCases: Array<PageCase> = [
  [
    'https://alice.bigcartel.com/',
    'store',
    { store: 'alice', domain: 'bigcartel.com', scheme: 'https' },
  ],
  [
    'https://alice.bigcartel.com/product/a-print',
    'store',
    { store: 'alice', domain: 'bigcartel.com', scheme: 'https' },
  ],
  [
    'http://alice.bigcartel.com/',
    'store',
    { store: 'alice', domain: 'bigcartel.com', scheme: 'http' },
  ],
  ['https://bigcartel.com/', 'platform', { host: 'bigcartel.com', scheme: 'https' }],
  ['https://www.bigcartel.com/', 'platform', { host: 'www.bigcartel.com', scheme: 'https' }],
  [
    'https://foo.alice.bigcartel.com/',
    'platform',
    { host: 'foo.alice.bigcartel.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = ['https://shop.example.com/category/prints', 'not-a-url']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://shop.example.com/theme_stylesheets/217471873/1704246899/theme.css',
    'asset',
    { theme: '217471873', version: '1704246899', scheme: 'https', host: 'shop.example.com' },
  ],
  [
    'https://shop.example.com/theme_stylesheets/theme/1704246899/theme.css',
    'platform',
    { scheme: 'https', host: 'shop.example.com' },
  ],
  [
    'https://shop.example.com/theme_stylesheets/217471873/1704246899/custom.css',
    'platform',
    { scheme: 'https', host: 'shop.example.com' },
  ],
]

describe('bigCartel', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bigCartel.feeds.readUrl(value)

      expect(bigCartel.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a store page', () => {
      const value = 'https://alice.bigcartel.com/product/a-print'

      expect(bigCartel.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the products path under another extension', () => {
      const value = 'https://alice.bigcartel.com/products.json'

      expect(bigCartel.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://bigcartel.com/products.rss'

      expect(bigCartel.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.bigcartel.com/products.rss'

      expect(bigCartel.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://foo.alice.bigcartel.com/products.rss'

      expect(bigCartel.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a store on its own domain', () => {
      const value = 'https://shop.example.com/products.rss'

      expect(bigCartel.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the products feed of a store', () => {
      const value = 'https://alice.bigcartel.com/product/a-print'
      const expected = 'https://alice.bigcartel.com/products.rss'
      const pageFeeds = bigCartel.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('products')).toBe(expected)
    })

    it('should keep the scheme of an http store', () => {
      const value = 'http://alice.bigcartel.com/'
      const expected = 'http://alice.bigcartel.com/products.rss'
      const pageFeeds = bigCartel.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('products')).toBe(expected)
    })

    it('should build the products feed of a store on its own domain', () => {
      const value = 'https://shop.example.com/product/a-print'
      const expected = 'https://shop.example.com/products.rss'
      const pageFeeds = bigCartel.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('products')).toBe(expected)
    })

    it('should return undefined without the page of a store', () => {
      const value = 'products'

      expect(bigCartel.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the products feed of a store with its hint', () => {
      const value = 'https://alice.bigcartel.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.bigcartel.com/products.rss',
        hint: { key: 'big-cartel:products' },
      }
      const pageFeeds = bigCartel.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('products')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a products feed over https', () => {
      const value = 'https://alice.bigcartel.com/products.rss'

      expect(getMainFeedUrl(value, [bigCartel])).toBe(value)
    })

    it('should keep a products feed over http', () => {
      const value = 'http://alice.bigcartel.com/products.rss'

      expect(getMainFeedUrl(value, [bigCartel])).toBe(value)
    })

    it('should keep the Google Merchant feed, which is no alias', () => {
      const value = 'https://alice.bigcartel.com/products.xml'

      expect(getMainFeedUrl(value, [bigCartel])).toBe(value)
    })

    it('should return undefined for a feed on a store on its own domain', () => {
      const value = 'http://shop.example.com/products.rss'

      expect(getMainFeedUrl(value, [bigCartel])).toBeUndefined()
    })

    it('should drop www in front of a store under http', () => {
      const value = 'http://www.alice.bigcartel.com/products.rss'
      const expected = 'http://alice.bigcartel.com/products.rss'

      expect(getMainFeedUrl(value, [bigCartel])).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bigCartel.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bigCartel.pages.readUrl(value)).toBeUndefined()
    })

    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = bigCartel.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://shop.example.com/Theme_stylesheets/217471873/1704246899/theme.css'
      const options = { isAnyHost: true }
      const page = bigCartel.pages.readUrl(value, options)

      expect(page?.key).toBe('asset')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
