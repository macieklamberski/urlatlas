import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { shopify } from './shopify.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.myshopify.com/blogs/news.atom', { key: 'shopify:blog' }],
  ['https://example.myshopify.com/en-us/blogs/news.atom', { key: 'shopify:blog' }],
  ['http://example.myshopify.com/fr/blogs/news.atom', { key: 'shopify:blog' }],
  ['http://example.myshopify.com/blogs/journal.atom/', { key: 'shopify:blog' }],
  ['https://example.myshopify.com/blogs/news/tagged/travel.atom', { key: 'shopify:blog-tag' }],
  ['https://example.myshopify.com/fr/blogs/news/tagged/travel.atom', { key: 'shopify:blog-tag' }],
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

describe('shopify', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(shopify.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed under a well-formed code that names no language', () => {
      const value = 'https://example.myshopify.com/xx/blogs/news.atom'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection feed under a code that names no language', () => {
      const value = 'https://example.myshopify.com/xx/collections/shirts.atom'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page on a store subdomain', () => {
      const value = 'https://example.myshopify.com/blogs/news'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a collection page on a store subdomain', () => {
      const value = 'https://example.myshopify.com/collections/all'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blogs/news.atom'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://myshopify.com/blogs/news.atom'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.myshopify.com/blogs/news.atom'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www in front of a store', () => {
      const value = 'https://www.example.myshopify.com/blogs/news.atom'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://shop.example.myshopify.com/blogs/news.atom'

      expect(shopify.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'news',
      }
      const expected = 'https://example.myshopify.com/blogs/news.atom'

      expect(shopify.feeds.getFeedUrl('blog', value)).toBe(expected)
    })

    it('should build the feed of a blog on a store domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
        handle: 'journal',
      }
      const expected = 'http://example.com/blogs/journal.atom'

      expect(shopify.feeds.getFeedUrl('blog', value)).toBe(expected)
    })

    it('should return undefined for the blog feed without a handle', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
      }

      expect(shopify.feeds.getFeedUrl('blog', value)).toBeUndefined()
    })

    it('should build the feed of a blog tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'news',
        tag: 'travel',
      }
      const expected = 'https://example.myshopify.com/blogs/news/tagged/travel.atom'

      expect(shopify.feeds.getFeedUrl('blog-tag', value)).toBe(expected)
    })

    it('should encode a space in a blog tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'news',
        tag: 'summer sale',
      }
      const expected = 'https://example.myshopify.com/blogs/news/tagged/summer%20sale.atom'

      expect(shopify.feeds.getFeedUrl('blog-tag', value)).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'shirts',
      }
      const expected = 'https://example.myshopify.com/collections/shirts.atom'

      expect(shopify.feeds.getFeedUrl('collection', value)).toBe(expected)
    })

    it('should build the feed of a collection narrowed to a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'all',
        tags: 'blue',
      }
      const expected = 'https://example.myshopify.com/collections/all/blue.atom'

      expect(shopify.feeds.getFeedUrl('collection-tag', value)).toBe(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the blog feed on the host of a post page', () => {
      const value = 'https://example.com/blogs/journal/a-post'
      const params = { handle: 'journal' }
      const expected = 'https://example.com/blogs/journal.atom'
      const pageFeeds = shopify.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog', params)).toBe(expected)
    })

    it('should build the bare blog tag feed for a market page', () => {
      const value = 'http://example.com/en-us/blogs/news/tagged/travel'
      const params = {
        handle: 'news',
        tag: 'travel',
      }
      const expected = 'http://example.com/blogs/news/tagged/travel.atom'
      const pageFeeds = shopify.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog-tag', params)).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a blog feed already on its main URL', () => {
      const value = 'https://example.myshopify.com/blogs/news.atom'

      expect(getMainFeedUrl(value, [shopify])).toBeUndefined()
    })

    it('should return undefined for a market blog feed, which is its own main URL', () => {
      const value = 'https://example.myshopify.com/en-us/blogs/news.atom'

      expect(getMainFeedUrl(value, [shopify])).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blogs/news.atom'

      expect(getMainFeedUrl(value, [shopify])).toBeUndefined()
    })
  })
})
