import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { shopify } from './shopify.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.myshopify.com/blogs/news.atom', { key: 'shopify:blog' }],
  ['https://example.myshopify.com/en-us/blogs/news.atom', { key: 'shopify:blog' }],
  ['http://example.myshopify.com/fr/blogs/news.atom', { key: 'shopify:blog' }],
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

const feedLeftAloneUrls = ['http://example.myshopify.com/blogs/journal.atom/']

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/blogs/news',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news/a-post',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/en-us/blogs/news/a-post',
    'blog',
    { locale: 'en-us', handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/zh-hant-hk/blogs/videos/a-post',
    'blog',
    { locale: 'zh-hant-hk', handle: 'videos', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/journal/a-post',
    'blog',
    { handle: 'journal', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news.atom',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/en-us/blogs/news.atom',
    'blog',
    { locale: 'en-us', handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news/tagged/travel',
    'blog-tag',
    { handle: 'news', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news/tagged/travel.atom',
    'blog-tag',
    { handle: 'news', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'http://example.myshopify.com/fr/blogs/news.atom',
    'blog',
    { locale: 'fr', handle: 'news', scheme: 'http', host: 'example.myshopify.com' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.com/Blogs/news',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com/products/shoes',
  'https://example.com/collections/shoes.atom',
  'https://example.myshopify.com/en-us/collections/all/blue.atom',
  'not-a-url',
]

describe('shopify', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = shopify.feeds.readUrl(value)

      expect(shopify.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

      expect(shopify.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a blog on a store domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
        handle: 'journal',
      }
      const expected = 'http://example.com/blogs/journal.atom'

      expect(shopify.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed without a handle', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
      }

      expect(shopify.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })

    it('should build the feed of a blog tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'news',
        tag: 'travel',
      }
      const expected = 'https://example.myshopify.com/blogs/news/tagged/travel.atom'

      expect(shopify.feeds.getFeedUrl('blog-tag', { values: value })).toBe(expected)
    })

    it('should encode a space in a blog tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'news',
        tag: 'summer sale',
      }
      const expected = 'https://example.myshopify.com/blogs/news/tagged/summer%20sale.atom'

      expect(shopify.feeds.getFeedUrl('blog-tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'shirts',
      }
      const expected = 'https://example.myshopify.com/collections/shirts.atom'

      expect(shopify.feeds.getFeedUrl('collection', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection narrowed to a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.myshopify.com',
        handle: 'all',
        tags: 'blue',
      }
      const expected = 'https://example.myshopify.com/collections/all/blue.atom'

      expect(shopify.feeds.getFeedUrl('collection-tag', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the blog feed on the host of a post page', () => {
      const value = 'https://example.com/blogs/journal/a-post'
      const params = { handle: 'journal' }
      const expected = 'https://example.com/blogs/journal.atom'
      const pageFeeds = shopify.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the bare blog tag feed for a market page', () => {
      const value = 'http://example.com/en-us/blogs/news/tagged/travel'
      const params = {
        handle: 'news',
        tag: 'travel',
      }
      const expected = 'http://example.com/blogs/news/tagged/travel.atom'
      const pageFeeds = shopify.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog-tag', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [shopify])).toBeUndefined()
    })

    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://example.myshopify.com/blogs/news.atom'

      expect(getMainFeedUrl(value, [shopify])).toBe(value)
    })

    it('should keep a market blog feed, which is its own main URL', () => {
      const value = 'https://example.myshopify.com/en-us/blogs/news.atom'

      expect(getMainFeedUrl(value, [shopify])).toBe(value)
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blogs/news.atom'

      expect(getMainFeedUrl(value, [shopify])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.myshopify.com/Blogs/news'
      const page = shopify.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = shopify.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(shopify.pages.readUrl(value, options)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = shopify.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
