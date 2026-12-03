import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { colorMeShop } from './colorMeShop.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.shop-pro.jp/?mode=rss', { key: 'color-me-shop:products', format: 'rdf' }],
  ['https://example.shop-pro.jp/?mode=atom', { key: 'color-me-shop:products', format: 'atom' }],
  ['http://example.shop-pro.jp/?mode=rss', { key: 'color-me-shop:products', format: 'rdf' }],
  ['http://example.shop-pro.jp/?mode=atom', { key: 'color-me-shop:products', format: 'atom' }],
]

const pageCases: Array<PageCase> = [
  ['https://example.shop-pro.jp/', 'shop', { host: 'example.shop-pro.jp', scheme: 'https' }],
  [
    'https://example.shop-pro.jp/?pid=193633107',
    'shop',
    { host: 'example.shop-pro.jp', scheme: 'https' },
  ],
  ['https://myimg2.shop-pro.jp/', 'shop', { host: 'myimg2.shop-pro.jp', scheme: 'https' }],
  ['https://img2shop.shop-pro.jp/', 'shop', { host: 'img2shop.shop-pro.jp', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'http://blog.example.shop-pro.jp/',
  'https://www.shop-pro.jp/',
  'https://img15.shop-pro.jp/',
  'https://acclog001.shop-pro.jp/',
  'https://shop-pro.jp/',
  'https://example.com/',
  'not-a-url',
]

describe('colorMeShop', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = colorMeShop.feeds.readUrl(value)

      expect(colorMeShop.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a product page', () => {
      const value = 'https://example.shop-pro.jp/?pid=12345'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a shop', () => {
      const value = 'https://example.shop-pro.jp/'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a mode that names no feed', () => {
      const value = 'https://example.shop-pro.jp/?mode=cate'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed mode on a path below the root', () => {
      const value = 'https://example.shop-pro.jp/feed?mode=rss'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a blog on a nested subdomain', () => {
      const value = 'http://blog.example.shop-pro.jp/?mode=atom'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a numbered image host', () => {
      const value = 'https://img15.shop-pro.jp/?mode=rss'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a numbered access-log host', () => {
      const value = 'https://acclog001.shop-pro.jp/?mode=atom'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'https://shop-pro.jp/?mode=rss'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.shop-pro.jp/?mode=rss'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a shop domain', () => {
      const value = 'https://www.example.com/?mode=rss'

      expect(colorMeShop.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the products feed without a page', () => {
      const value = {}
      const feedUrl = colorMeShop.feeds.getFeedUrl('products', { values: value, format: 'rdf' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the rdf feed of the shop a product page is on', () => {
      const value = 'https://example.shop-pro.jp/?pid=12345'
      const expected = 'https://example.shop-pro.jp/?mode=rss'
      const feedUrl = colorMeShop.feeds.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the atom feed of the shop a product page is on', () => {
      const value = 'https://example.shop-pro.jp/?pid=12345'
      const expected = 'https://example.shop-pro.jp/?mode=atom'
      const feedUrl = colorMeShop.feeds.forSite(value)?.getFeedUrl('products', { format: 'atom' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.shop-pro.jp/'
      const expected = 'http://example.shop-pro.jp/?mode=rss'
      const feedUrl = colorMeShop.feeds.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a shop on its own domain', () => {
      const value = 'https://www.example.com/'
      const expected = 'https://www.example.com/?mode=rss'
      const feedUrl = colorMeShop.feeds.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should return the rdf feed with its format in the hint', () => {
      const value = 'https://example.shop-pro.jp/'
      const expected: FeedEntry = {
        uri: 'https://example.shop-pro.jp/?mode=rss',
        hint: { key: 'color-me-shop:products', format: 'rdf' },
      }
      const feed = colorMeShop.feeds.forSite(value)?.getFeedEntry('products', { format: 'rdf' })

      expect(feed).toEqual(expected)
    })

    it('should return the atom feed with its format in the hint', () => {
      const value = 'https://example.shop-pro.jp/'
      const expected: FeedEntry = {
        uri: 'https://example.shop-pro.jp/?mode=atom',
        hint: { key: 'color-me-shop:products', format: 'atom' },
      }
      const feed = colorMeShop.feeds.forSite(value)?.getFeedEntry('products', { format: 'atom' })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a feed over https', () => {
      const value = 'https://example.shop-pro.jp/?mode=rss'

      expect(getMainFeedUrl(value, [colorMeShop])).toBe(value)
    })

    it('should keep a feed over http', () => {
      const value = 'http://example.shop-pro.jp/?mode=atom'

      expect(getMainFeedUrl(value, [colorMeShop])).toBe(value)
    })

    it('should return undefined for a feed on a shop domain', () => {
      const value = 'http://www.example.com/?mode=rss'

      expect(getMainFeedUrl(value, [colorMeShop])).toBeUndefined()
    })

    it('should drop www in front of a shop under http', () => {
      const value = 'http://www.example.shop-pro.jp/?mode=rss'
      const expected = 'http://example.shop-pro.jp/?mode=rss'

      expect(getMainFeedUrl(value, [colorMeShop])).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = colorMeShop.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(colorMeShop.pages.readUrl(value)).toBeUndefined()
    })
  })
})
