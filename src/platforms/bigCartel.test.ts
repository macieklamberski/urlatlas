import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bigCartel } from './bigCartel.js'
import type { FeedClaimCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bigcartel.com/products.rss', { key: 'big-cartel:products' }],
  ['http://alice.bigcartel.com/products.rss', { key: 'big-cartel:products' }],
  ['https://ALICE.bigcartel.com/products.rss', { key: 'big-cartel:products' }],
  ['https://alice.bigcartel.com/products.xml', { key: 'big-cartel:products' }],
  ['http://alice.bigcartel.com/products.xml', { key: 'big-cartel:products' }],
]

describe('bigCartel', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(bigCartel.feeds.getFeedHint(value)).toEqual(expected)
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
      const pageFeeds = bigCartel.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('products')).toBe(expected)
    })

    it('should keep the scheme of an http store', () => {
      const value = 'http://alice.bigcartel.com/'
      const expected = 'http://alice.bigcartel.com/products.rss'
      const pageFeeds = bigCartel.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('products')).toBe(expected)
    })

    it('should build the products feed of a store on its own domain', () => {
      const value = 'https://shop.example.com/product/a-print'
      const expected = 'https://shop.example.com/products.rss'
      const pageFeeds = bigCartel.feeds.forUrl(value)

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
      const pageFeeds = bigCartel.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('products')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a products feed over https', () => {
      const value = 'https://alice.bigcartel.com/products.rss'

      expect(getMainFeedUrl(value, [bigCartel])).toBeUndefined()
    })

    it('should return undefined for a products feed over http', () => {
      const value = 'http://alice.bigcartel.com/products.rss'

      expect(getMainFeedUrl(value, [bigCartel])).toBeUndefined()
    })

    it('should return undefined for the Google Merchant feed, which is no alias', () => {
      const value = 'https://alice.bigcartel.com/products.xml'

      expect(getMainFeedUrl(value, [bigCartel])).toBeUndefined()
    })

    it('should return undefined for a feed on a store on its own domain', () => {
      const value = 'http://shop.example.com/products.rss'

      expect(getMainFeedUrl(value, [bigCartel])).toBeUndefined()
    })
  })
})
