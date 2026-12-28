import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import { shopify } from './shopify.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.myshopify.com/blogs/news.atom', { key: 'shopify:blog' }],
  ['https://example.myshopify.com/en-us/blogs/news.atom', { key: 'shopify:blog' }],
  ['http://example.myshopify.com/fr/blogs/news.atom', { key: 'shopify:blog' }],
  ['https://example.myshopify.com/blogs/news/tagged/travel.atom', { key: 'shopify:blog-tag' }],
  ['https://example.myshopify.com/fr/blogs/news/tagged/travel.atom', { key: 'shopify:blog-tag' }],
  [
    'https://example.myshopify.com/blogs/collections/tagged/travel.atom',
    { key: 'shopify:blog-tag' },
  ],
  ['https://example.myshopify.com/collections/shirts.atom', { key: 'shopify:collection' }],
  ['https://example.myshopify.com/en-us/collections/shirts.atom', { key: 'shopify:collection' }],
  ['https://example.myshopify.com/collections/all/blue.atom', { key: 'shopify:collection-tag' }],
  [
    'https://example.myshopify.com/collections/all/blue+cotton.atom',
    { key: 'shopify:collection-tag' },
  ],
  [
    'https://example.myshopify.com/en-us/collections/all/blue.atom',
    { key: 'shopify:collection-tag' },
  ],
  [
    'https://example.myshopify.com/collections/collections/blue.atom',
    { key: 'shopify:collection-tag' },
  ],
]

const feedLeftAloneUrls = ['http://example.myshopify.com/blogs/journal.atom/']

const builtFeedUrls = [
  'https://example.myshopify.com/fr/blogs/news.atom',
  'https://example.myshopify.com/fr/blogs/news/tagged/travel.atom',
  'https://example.myshopify.com/fr/collections/shirts.atom',
  'https://example.myshopify.com/fr/collections/all/blue.atom',
]

describe('shopify', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(shopify, [value, expected], false)
    })

    it('should return undefined for a feed under a well-formed code that names no language', () => {
      const value = 'https://example.myshopify.com/xx/blogs/news.atom'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection feed under a code that names no language', () => {
      const value = 'https://example.myshopify.com/xx/collections/shirts.atom'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page on a store subdomain', () => {
      const value = 'https://example.myshopify.com/blogs/news'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection page on a store subdomain', () => {
      const value = 'https://example.myshopify.com/collections/all'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blogs/news.atom'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://myshopify.com/blogs/news.atom'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.myshopify.com/blogs/news.atom'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://shop.example.myshopify.com/blogs/news.atom'

      expect(shopify.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = shopify.readUrl(value)
      const built = feed && shopify.getFeedUrl(feed.key, { values: feed.values })

      expect(built).toBe(value)
    })

    it('should build the feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'news',
      }
      const expected = 'https://example.myshopify.com/blogs/news.atom'

      expect(shopify.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a blog on a store domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
        handle: 'journal',
      }
      const expected = 'http://example.com/blogs/journal.atom'

      expect(shopify.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a blog tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'news',
        tag: 'travel',
      }
      const expected = 'https://example.myshopify.com/blogs/news/tagged/travel.atom'

      expect(shopify.getFeedUrl('blog-tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'shirts',
      }
      const expected = 'https://example.myshopify.com/collections/shirts.atom'

      expect(shopify.getFeedUrl('collection', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection narrowed to a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'all',
        tags: 'blue',
      }
      const expected = 'https://example.myshopify.com/collections/all/blue.atom'

      expect(shopify.getFeedUrl('collection-tag', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the blog feed on the host of a post page', () => {
      const value = 'https://example.com/blogs/journal/a-post'
      const params = { handle: 'journal' }
      const expected = 'https://example.com/blogs/journal.atom'
      const pageFeeds = shopify.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the bare blog tag feed for a market page', () => {
      const value = 'http://example.com/en-us/blogs/news/tagged/travel'
      const params = {
        handle: 'news',
        tag: 'travel',
      }
      const expected = 'http://example.com/blogs/news/tagged/travel.atom'
      const pageFeeds = shopify.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog-tag', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(shopify.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should keep a market blog feed, which is its own main URL', () => {
      const value = 'https://example.myshopify.com/en-us/blogs/news.atom'

      expect(shopify.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blogs/news.atom'

      expect(shopify.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
