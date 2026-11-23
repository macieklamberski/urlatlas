import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { producthunt } from './producthunt.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://www.producthunt.com/feed', { key: 'producthunt:products' }],
  ['http://producthunt.com/feed', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed/', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?cache=12345', { key: 'producthunt:products' }],
  ['https://www.producthunt.com/feed?category=example', { key: 'producthunt:category' }],
  ['http://producthunt.com/feed?category=example', { key: 'producthunt:category' }],
]

const feedPageValues: Array<string> = [
  'https://www.producthunt.com/',
  'https://www.producthunt.com/products/example',
  'https://www.producthunt.com/topics/example',
  'https://www.producthunt.com/products/example/feed',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://producthunt.com/feed', 'https://www.producthunt.com/feed'],
  ['http://www.producthunt.com/feed', 'https://www.producthunt.com/feed'],
  ['http://producthunt.com/feed', 'https://www.producthunt.com/feed'],
  [
    'http://producthunt.com/feed?category=example',
    'https://www.producthunt.com/feed?category=example',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://www.producthunt.com/products/notion', 'product', { slug: 'notion' }],
  ['https://www.producthunt.com/Products/notion', 'product', { slug: 'notion' }],
  ['https://producthunt.com/products/notion', 'product', { slug: 'notion' }],
  [
    'https://www.producthunt.com/products/notion/reviews',
    'product',
    { slug: 'notion', tail: ['reviews'] },
  ],
  ['https://www.producthunt.com/topics/productivity', 'topic', { topic: 'productivity' }],
  ['https://www.producthunt.com/topics/productivity/', 'topic', { topic: 'productivity' }],
  ['https://www.producthunt.com/Topics/productivity', 'topic', { topic: 'productivity' }],
  ['https://www.producthunt.com/', 'home', {}],
  ['https://www.producthunt.com/topics', 'home', { tail: ['topics'] }],
  [
    'https://www.producthunt.com/topics/productivity/launches',
    'home',
    { tail: ['topics', 'productivity', 'launches'] },
  ],
  ['https://www.producthunt.com/categories/tech', 'home', { tail: ['categories', 'tech'] }],
  ['https://www.producthunt.com/@alice', 'home', { tail: ['@alice'] }],
  ['https://producthunt.com/', 'home', {}],
  [
    'https://www.producthunt.com/topics/artificial-intelligence',
    'topic',
    { topic: 'artificial-intelligence' },
  ],
  ['https://www.producthunt.com/posts/some-product', 'home', { tail: ['posts', 'some-product'] }],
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
      expect(producthunt.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the products feed', () => {
      const expected = 'https://www.producthunt.com/feed'

      expect(producthunt.feeds.getFeedUrl('products')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'developer-tools' }
      const expected = 'https://www.producthunt.com/feed?category=developer-tools'

      expect(producthunt.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should encode a space and an ampersand in a category', () => {
      const value = { category: 'tech & tools' }
      const expected = 'https://www.producthunt.com/feed?category=tech%20%26%20tools'

      expect(producthunt.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {}

      expect(producthunt.feeds.getFeedUrl('category', value)).toBeUndefined()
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

      expect(producthunt.feeds.getFeedEntry('category', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [producthunt])).toBe(expected)
    })

    it('should return undefined for the products feed already on its main URL', () => {
      const value = 'https://www.producthunt.com/feed'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })

    it('should return undefined for a category feed already on its main URL', () => {
      const value = 'https://www.producthunt.com/feed?category=example'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })

    it('should return undefined for the products feed with a trailing slash', () => {
      const value = 'https://producthunt.com/feed/'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'http://example.com/feed'

      expect(getMainFeedUrl(value, [producthunt])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = producthunt.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(producthunt.pages.read(value)).toBeUndefined()
    })
  })
})
