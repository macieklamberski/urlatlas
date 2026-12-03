import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { producthunt } from './producthunt.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?cache=12345', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?category=example', { key: 'producthunt:category' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed/', { key: 'producthunt:products' }],
  ['http://producthunt.com/feed?category=example', { key: 'producthunt:category' }],
]

const feedPageValues: Array<string> = [
  'https://www.producthunt.com/',
  'https://www.producthunt.com/products/example',
  'https://www.producthunt.com/topics/example',
  'https://www.producthunt.com/products/example/feed',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.producthunt.com/feed', 'https://www.producthunt.com/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://producthunt.com/feed', 'https://www.producthunt.com/feed'],
  ['http://producthunt.com/feed', 'https://www.producthunt.com/feed'],
  [
    'http://producthunt.com/feed?category=example',
    'https://www.producthunt.com/feed?category=example',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://www.producthunt.com/products/notion', 'product', { slug: 'notion' }],
  ['https://www.producthunt.com/products/notion/reviews', 'product', { slug: 'notion' }],
  ['https://www.producthunt.com/topics/productivity', 'topic', { topic: 'productivity' }],
  ['https://www.producthunt.com/', 'home', {}],
  ['https://www.producthunt.com/topics', 'home', {}],
  ['https://www.producthunt.com/topics/productivity/launches', 'home', {}],
  ['https://www.producthunt.com/categories/tech', 'home', {}],
  ['https://www.producthunt.com/@alice', 'home', {}],
  [
    'https://www.producthunt.com/topics/artificial-intelligence',
    'topic',
    { topic: 'artificial-intelligence' },
  ],
  ['https://www.producthunt.com/posts/some-product', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.producthunt.com/Products/notion', 'product', { slug: 'notion' }],
  ['https://producthunt.com/products/notion', 'product', { slug: 'notion' }],
  ['https://www.producthunt.com/topics/productivity/', 'topic', { topic: 'productivity' }],
  ['https://www.producthunt.com/Topics/productivity', 'topic', { topic: 'productivity' }],
  ['https://producthunt.com/', 'home', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/products/notion',
  'https://example.com/producthunt',
  'https://example.com/',
  'not-a-url',
]

describe('producthunt', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = producthunt.feeds.readUrl(value)

      expect(producthunt.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedPageValues)('should return undefined for the page %s', (value) => {
      expect(producthunt.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another subdomain', () => {
      const value = 'https://api.producthunt.com/feed'

      expect(producthunt.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/feed'

      expect(producthunt.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(producthunt.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the products feed', () => {
      const expected = 'https://www.producthunt.com/feed'

      expect(producthunt.feeds.getFeedUrl('products')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'developer-tools' }
      const expected = 'https://www.producthunt.com/feed?category=developer-tools'

      expect(producthunt.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should encode a space and an ampersand in a category', () => {
      const value = { category: 'tech & tools' }
      const expected = 'https://www.producthunt.com/feed?category=tech%20%26%20tools'

      expect(producthunt.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {}

      expect(producthunt.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the products feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://www.producthunt.com/feed',
        hint: { key: 'producthunt:products' },
      }

      expect(producthunt.feeds.getFeedEntry('products')).toEqual(expected)
    })

    it('should return the feed of a category with its hint', () => {
      const value = { category: 'developer-tools' }
      const expected: FeedEntry = {
        uri: 'https://www.producthunt.com/feed?category=developer-tools',
        hint: { key: 'producthunt:category' },
      }

      expect(producthunt.feeds.getFeedEntry('category', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = producthunt.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [producthunt])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep the products feed already on its main URL', () => {
      const value = 'https://www.producthunt.com/feed'

      expect(getMainFeedUrl(value, [producthunt])).toBe(value)
    })

    it('should keep a category feed already on its main URL', () => {
      const value = 'https://www.producthunt.com/feed?category=example'

      expect(getMainFeedUrl(value, [producthunt])).toBe(value)
    })

    it('should write the products feed with a trailing slash as its main URL', () => {
      const value = 'https://producthunt.com/feed/'
      const expected = 'https://www.producthunt.com/feed'

      expect(getMainFeedUrl(value, [producthunt])).toBe(expected)
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'http://example.com/feed'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [producthunt])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = producthunt.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(producthunt.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.producthunt.com/Products/notion'
      const page = producthunt.pages.readUrl(value)

      expect(page?.key).toBe('product')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = producthunt.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should build the logo of a product', () => {
      const value = { logoUuid: '5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg' }
      const expected = 'https://ph-files.imgix.net/5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg'

      expect(producthunt.favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })

    it('should write a topic image as its square crop', () => {
      const value =
        'https://ph-files.imgix.net/5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg?auto=format'
      const expected =
        'https://ph-files.imgix.net/5e906c86-5776-4ef0-9841-2b76dea8e255.jpeg?fit=crop&w=256&h=256'

      expect(producthunt.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should not read the generic share image', () => {
      const value =
        'https://ph-static.imgix.net/product-hunt-logo-horizontal-orange-background.png?auto=format'

      expect(producthunt.favicons.readUrl(value)).toBeUndefined()
    })
  })
})
