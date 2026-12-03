import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow, UrlValues } from 'urlmason'
import type { FeedEntry, FeedFormat, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bigcommerce } from './bigcommerce.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

type BigcommerceKey = Parameters<typeof bigcommerce.feeds.getFeedUrl>[0]

const storeUrl = 'https://www.example.com/hats/'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://alice.mybigcommerce.com/rss.php?categoryid=18&type=rss',
    { key: 'bigcommerce:category-new-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?categoryid=18&type=atom',
    { key: 'bigcommerce:category-new-products', format: 'atom' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?categoryid=18',
    { key: 'bigcommerce:category-new-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?type=rss&categoryid=18',
    { key: 'bigcommerce:category-new-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&categoryid=18&type=rss',
    { key: 'bigcommerce:category-popular-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&categoryid=18&type=atom',
    { key: 'bigcommerce:category-popular-products', format: 'atom' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&categoryid=18',
    { key: 'bigcommerce:category-popular-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=searchproducts&search_query=shoes&type=rss',
    { key: 'bigcommerce:search', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=searchproducts&search_query=shoes&type=atom',
    { key: 'bigcommerce:search', format: 'atom' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=searchproducts&search_query=shoes',
    { key: 'bigcommerce:search', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=searchproducts&search_query=red%20hat&type=rss',
    { key: 'bigcommerce:search', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?type=rss',
    { key: 'bigcommerce:new-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?type=atom',
    { key: 'bigcommerce:new-products', format: 'atom' },
  ],
  ['https://alice.mybigcommerce.com/rss.php', { key: 'bigcommerce:new-products', format: 'rss' }],
  [
    'http://alice.mybigcommerce.com/rss.php?type=rss',
    { key: 'bigcommerce:new-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&type=rss',
    { key: 'bigcommerce:popular-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&type=atom',
    { key: 'bigcommerce:popular-products', format: 'atom' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts',
    { key: 'bigcommerce:popular-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=featuredproducts&type=rss',
    { key: 'bigcommerce:featured-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=featuredproducts&type=atom',
    { key: 'bigcommerce:featured-products', format: 'atom' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=featuredproducts',
    { key: 'bigcommerce:featured-products', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=newblogs&type=rss',
    { key: 'bigcommerce:blog', format: 'rss' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=newblogs&type=atom',
    { key: 'bigcommerce:blog', format: 'atom' },
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=newblogs',
    { key: 'bigcommerce:blog', format: 'rss' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.alice.mybigcommerce.com/rss.php?type=rss',
    { key: 'bigcommerce:new-products', format: 'rss' },
  ],
]

const feedBuildCases: Array<[BigcommerceKey, FeedFormat, UrlValues, string]> = [
  [
    'category-new-products',
    'rss',
    { categoryId: '18' },
    'https://www.example.com/rss.php?categoryid=18&type=rss',
  ],
  [
    'category-new-products',
    'atom',
    { categoryId: '18' },
    'https://www.example.com/rss.php?categoryid=18&type=atom',
  ],
  [
    'category-popular-products',
    'rss',
    { categoryId: '18' },
    'https://www.example.com/rss.php?action=popularproducts&categoryid=18&type=rss',
  ],
  [
    'category-popular-products',
    'atom',
    { categoryId: '18' },
    'https://www.example.com/rss.php?action=popularproducts&categoryid=18&type=atom',
  ],
  [
    'search',
    'rss',
    { query: 'hat' },
    'https://www.example.com/rss.php?action=searchproducts&search_query=hat&type=rss',
  ],
  [
    'search',
    'atom',
    { query: 'hat' },
    'https://www.example.com/rss.php?action=searchproducts&search_query=hat&type=atom',
  ],
  ['new-products', 'rss', {}, 'https://www.example.com/rss.php?type=rss'],
  ['new-products', 'atom', {}, 'https://www.example.com/rss.php?type=atom'],
  [
    'popular-products',
    'rss',
    {},
    'https://www.example.com/rss.php?action=popularproducts&type=rss',
  ],
  [
    'popular-products',
    'atom',
    {},
    'https://www.example.com/rss.php?action=popularproducts&type=atom',
  ],
  [
    'featured-products',
    'rss',
    {},
    'https://www.example.com/rss.php?action=featuredproducts&type=rss',
  ],
  [
    'featured-products',
    'atom',
    {},
    'https://www.example.com/rss.php?action=featuredproducts&type=atom',
  ],
  ['blog', 'rss', {}, 'https://www.example.com/rss.php?action=newblogs&type=rss'],
  ['blog', 'atom', {}, 'https://www.example.com/rss.php?action=newblogs&type=atom'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://alice.mybigcommerce.com/rss.php?categoryid=18',
    'https://alice.mybigcommerce.com/rss.php?categoryid=18&type=rss',
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?type=rss&categoryid=18',
    'https://alice.mybigcommerce.com/rss.php?categoryid=18&type=rss',
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&categoryid=18',
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&categoryid=18&type=rss',
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=searchproducts&search_query=shoes',
    'https://alice.mybigcommerce.com/rss.php?action=searchproducts&search_query=shoes&type=rss',
  ],
  ['https://alice.mybigcommerce.com/rss.php', 'https://alice.mybigcommerce.com/rss.php?type=rss'],
  ['http://alice.mybigcommerce.com/rss.php', 'https://alice.mybigcommerce.com/rss.php?type=rss'],
  [
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts',
    'https://alice.mybigcommerce.com/rss.php?action=popularproducts&type=rss',
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=featuredproducts',
    'https://alice.mybigcommerce.com/rss.php?action=featuredproducts&type=rss',
  ],
  [
    'https://alice.mybigcommerce.com/rss.php?action=newblogs',
    'https://alice.mybigcommerce.com/rss.php?action=newblogs&type=rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.alice.mybigcommerce.com/rss.php?type=rss',
    'https://alice.mybigcommerce.com/rss.php?type=rss',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.example.com/search.php?search_query=hat',
    'search',
    { query: 'hat', scheme: 'https', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/search.php?search_query=red%20hat',
    'search',
    { query: 'red hat', scheme: 'https', host: 'www.example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.com/hats/?search_query=hat',
  'https://www.example.com/search.php',
  'https://www.example.com/',
  'not-a-url',
]

describe('bigcommerce', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bigcommerce.feeds.readUrl(value)

      expect(bigcommerce.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a store page', () => {
      const value = 'https://alice.mybigcommerce.com/shoes/'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another script of a store', () => {
      const value = 'https://alice.mybigcommerce.com/feed.php?type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a type that is neither rss nor atom', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?type=json'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an action no row holds', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?action=unknown&type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the search action without a query', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?action=searchproducts&type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://mybigcommerce.com/rss.php?type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.mybigcommerce.com/rss.php?type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/rss.php?type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed without a type on a custom domain', () => {
      const value = 'https://example.com/rss.php'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the category id', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?categoryid=shoes&type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category id of zero', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?categoryid=0&type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the popular products category id', () => {
      const value =
        'https://alice.mybigcommerce.com/rss.php?action=popularproducts&categoryid=shoes&type=rss'

      expect(bigcommerce.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(bigcommerce.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed as %s', (key, format, value, expected) => {
      const pageFeeds = bigcommerce.feeds.forSite(storeUrl)

      expect(pageFeeds?.getFeedUrl(key, { values: value, format })).toBe(expected)
    })

    it('should keep the scheme of an http store', () => {
      const value = 'http://alice.mybigcommerce.com/'
      const expected = 'http://alice.mybigcommerce.com/rss.php?type=rss'
      const pageFeeds = bigcommerce.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('new-products', { format: 'rss' })).toBe(expected)
    })

    it('should escape a space in the search query as %20', () => {
      const value = { query: 'red hat' }
      const expected =
        'https://www.example.com/rss.php?action=searchproducts&search_query=red%20hat&type=rss'
      const pageFeeds = bigcommerce.feeds.forSite(storeUrl)

      expect(pageFeeds?.getFeedUrl('search', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should encode an & in the search query', () => {
      const value = { query: 'hats & caps' }
      const expected =
        'https://www.example.com/rss.php?action=searchproducts&search_query=hats%20%26%20caps&type=atom'
      const pageFeeds = bigcommerce.feeds.forSite(storeUrl)

      expect(pageFeeds?.getFeedUrl('search', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for a category feed without a category id', () => {
      const value = {}
      const pageFeeds = bigcommerce.feeds.forSite(storeUrl)
      const feedUrl = pageFeeds?.getFeedUrl('category-new-products', {
        values: value,
        format: 'rss',
      })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a word in place of the category id', () => {
      const value = { categoryId: 'shoes' }
      const pageFeeds = bigcommerce.feeds.forSite(storeUrl)
      const feedUrl = pageFeeds?.getFeedUrl('category-new-products', {
        values: value,
        format: 'rss',
      })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a feed without the page of a store', () => {
      const value = {}
      const feedUrl = bigcommerce.feeds.getFeedUrl('new-products', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS feed with and without its type', () => {
      const value = {}
      const expected: FeedSpellings = {
        uri: ['https://www.example.com/rss.php?type=rss', 'https://www.example.com/rss.php'],
        hint: { key: 'bigcommerce:new-products', format: 'rss' },
      }
      const pageFeeds = bigcommerce.feeds.forSite(storeUrl)

      expect(pageFeeds?.getFeedSpellings('new-products', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the one spelling of the Atom feed', () => {
      const value = {}
      const expected: FeedEntry = {
        uri: 'https://www.example.com/rss.php?type=atom',
        hint: { key: 'bigcommerce:new-products', format: 'atom' },
      }
      const pageFeeds = bigcommerce.feeds.forSite(storeUrl)
      const spellings = pageFeeds?.getFeedSpellings('new-products', {
        values: value,
        format: 'atom',
      })

      expect(spellings).toEqual(expected)
    })
  })

  describe('readUrl', () => {
    it('should read a category new products RSS feed on a store domain', () => {
      const value = 'https://www.example.com/rss.php?categoryid=153033&type=rss'
      const options = { isAnyHost: true }
      const expected = {
        categoryId: '153033',
        scheme: 'https',
        host: 'www.example.com',
      }
      const feed = bigcommerce.feeds.readUrl(value, options)

      expect(feed?.key).toBe('category-new-products')
      expect(feed?.row.format).toBe('rss')
      expect(feed?.values).toEqual(expected)
    })

    it('should read a category new products Atom feed on a store domain', () => {
      const value = 'https://www.example.com/rss.php?categoryid=153033&type=atom'
      const options = { isAnyHost: true }
      const expected = {
        categoryId: '153033',
        scheme: 'https',
        host: 'www.example.com',
      }
      const feed = bigcommerce.feeds.readUrl(value, options)

      expect(feed?.key).toBe('category-new-products')
      expect(feed?.row.format).toBe('atom')
      expect(feed?.values).toEqual(expected)
    })

    it('should read a category popular products RSS feed on a store domain', () => {
      const value =
        'https://www.example.com/rss.php?action=popularproducts&categoryid=153033&type=rss'
      const options = { isAnyHost: true }
      const expected = {
        categoryId: '153033',
        scheme: 'https',
        host: 'www.example.com',
      }
      const feed = bigcommerce.feeds.readUrl(value, options)

      expect(feed?.key).toBe('category-popular-products')
      expect(feed?.row.format).toBe('rss')
      expect(feed?.values).toEqual(expected)
    })

    it('should read a category popular products Atom feed on a store domain', () => {
      const value =
        'https://www.example.com/rss.php?action=popularproducts&categoryid=153033&type=atom'
      const options = { isAnyHost: true }
      const expected = {
        categoryId: '153033',
        scheme: 'https',
        host: 'www.example.com',
      }
      const feed = bigcommerce.feeds.readUrl(value, options)

      expect(feed?.key).toBe('category-popular-products')
      expect(feed?.row.format).toBe('atom')
      expect(feed?.values).toEqual(expected)
    })

    it('should return undefined for category 0 on a store domain', () => {
      const value = 'https://www.example.com/rss.php?categoryid=0&type=rss'
      const options = { isAnyHost: true }

      expect(bigcommerce.feeds.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = bigcommerce.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bigcommerce])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep an RSS feed already on its main URL', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?type=rss'

      expect(getMainFeedUrl(value, [bigcommerce])).toBe(value)
    })

    it('should keep an Atom feed, which has no other spelling', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?type=atom'

      expect(getMainFeedUrl(value, [bigcommerce])).toBe(value)
    })

    it("should write an http feed on BigCommerce's domain over https", () => {
      const value = 'http://alice.mybigcommerce.com/rss.php?type=rss'
      const expected = 'https://alice.mybigcommerce.com/rss.php?type=rss'

      expect(getMainFeedUrl(value, [bigcommerce])).toBe(expected)
    })

    it('should return undefined for a feed without a type on a custom domain', () => {
      const value = 'https://example.com/rss.php'

      expect(getMainFeedUrl(value, [bigcommerce])).toBeUndefined()
    })

    it('should return undefined for a store page', () => {
      const value = 'https://alice.mybigcommerce.com/shoes/'

      expect(getMainFeedUrl(value, [bigcommerce])).toBeUndefined()
    })

    it('should return undefined for a word in place of the category id', () => {
      const value = 'https://alice.mybigcommerce.com/rss.php?categoryid=shoes'

      expect(getMainFeedUrl(value, [bigcommerce])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [bigcommerce])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = bigcommerce.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(bigcommerce.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.example.com/Search.php?search_query=hat'
      const options = { isAnyHost: true }
      const page = bigcommerce.pages.readUrl(value, options)

      expect(page?.key).toBe('search')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
