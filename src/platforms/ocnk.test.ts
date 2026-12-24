import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { ocnk } from './ocnk.js'

const feedClaimValues: Array<string> = [
  'https://example.ocnk.net/rss/rss.php',
  'http://example.ocnk.net/rss/rss.php',
]

const homepageFeedClaimCases: Array<FeedClaimCase> = [
  ['https://orange.salon.tm/rss.php', { key: 'ocnk:posts', format: 'rss' }],
  ['https://fukudasyouten.ocnk.me/rss.php?type=diary', { key: 'ocnk:diary', format: 'rss' }],
  ['https://kanbara-futsal.style.tm/rss.php?type=news', { key: 'ocnk:news', format: 'rss' }],
]

const feedUnchangedValues: Array<string> = ['http://www.example.com/rss/rss.php']

const pageCases: Array<PageCase> = [
  ['https://alice.ocnk.net/', 'shop', { shop: 'alice', domain: 'ocnk.net', scheme: 'https' }],
  [
    'https://alice.ocnk.net/product/12',
    'shop',
    { shop: 'alice', domain: 'ocnk.net', scheme: 'https' },
  ],
  ['http://alice.ocnk.net/', 'shop', { shop: 'alice', domain: 'ocnk.net', scheme: 'http' }],
  [
    'https://orange.salon.tm/news-detail/55',
    'homepage',
    { homepage: 'orange', domain: 'salon.tm', scheme: 'https' },
  ],
  [
    'https://fukudasyouten.ocnk.me/',
    'homepage',
    { homepage: 'fukudasyouten', domain: 'ocnk.me', scheme: 'https' },
  ],
  [
    'https://princessclub.style.tm/',
    'homepage',
    { homepage: 'princessclub', domain: 'style.tm', scheme: 'https' },
  ],
  ['https://www.ocnk.me/', 'platform', { host: 'www.ocnk.me', scheme: 'https' }],
  ['https://ocnk.net/', 'platform', { host: 'ocnk.net', scheme: 'https' }],
  ['https://www.ocnk.net/', 'platform', { host: 'www.ocnk.net', scheme: 'https' }],
  ['https://a.example.ocnk.net/', 'platform', { host: 'a.example.ocnk.net', scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['https://example.com/']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://www.example.com/res/touch018/js/pack/ocnk-min.js?1613362012',
    'asset',
    { template: 'touch018', scheme: 'https', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/res/layout001/js/ocnk.js',
    'asset',
    { template: 'layout001', scheme: 'https', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/res/layout001/js/jquery.js',
    'platform',
    { scheme: 'https', host: 'www.example.com' },
  ],
]

const feedMainUrls = ['http://example.ocnk.net/rss/rss.php']

describe('ocnk', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the products hint of %s', (value) => {
      expectFeedHint(ocnk, [value, { key: 'ocnk:products', format: 'rdf' }], false)
    })

    it.each(homepageFeedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ocnk, [value, expected], false)
    })

    it('should return undefined for a product page', () => {
      const value = 'https://example.ocnk.net/product/24'

      expect(ocnk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed folder without the feed file', () => {
      const value = 'https://example.ocnk.net/rss/'

      expect(ocnk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex domain', () => {
      const value = 'https://ocnk.net/rss/rss.php'

      expect(ocnk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.ocnk.net/rss/rss.php'

      expect(ocnk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on a nested subdomain', () => {
      const value = 'https://a.example.ocnk.net/rss/rss.php'

      expect(ocnk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on a shop domain', () => {
      const value = 'https://www.example.com/rss/rss.php'

      expect(ocnk.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the feed of the shop a product page is on', () => {
      const value = 'https://example.ocnk.net/product/24'
      const expected = 'https://example.ocnk.net/rss/rss.php'
      const feedUrl = ocnk.feeds.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.ocnk.net/'
      const expected = 'http://example.ocnk.net/rss/rss.php'
      const feedUrl = ocnk.feeds.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a shop on its own domain', () => {
      const value = 'https://www.example.com/product/24'
      const expected = 'https://www.example.com/rss/rss.php'
      const feedUrl = ocnk.feeds.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the posts feed of a homepage on its own domain', () => {
      const value = 'https://www.example.com/news-detail/55'
      const expected = 'https://www.example.com/rss.php'
      const feedUrl = ocnk.feeds.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should build the diary feed of a homepage', () => {
      const value = 'https://nimu.salon.tm/'
      const expected = 'https://nimu.salon.tm/rss.php?type=diary'
      const feedUrl = ocnk.feeds.forSite(value)?.getFeedUrl('diary')

      expect(feedUrl).toBe(expected)
    })

    it('should return the feed with its format in the hint', () => {
      const value = 'https://example.ocnk.net/'
      const expected: FeedEntry = {
        uri: 'https://example.ocnk.net/rss/rss.php',
        hint: { key: 'ocnk:products', format: 'rdf' },
      }
      const feed = ocnk.feeds.forSite(value)?.getFeedEntry('products', { format: 'rdf' })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(ocnk, [value, value], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [ocnk])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ocnk.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(ocnk.pages.readUrl(value)).toBeUndefined()
    })

    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      expectRead(ocnk.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.example.com/Res/touch018/js/pack/ocnk-min.js?1613362012'
      const options = { isAnyHost: true }
      const page = ocnk.pages.readUrl(value, options)

      expect(page?.key).toBe('asset')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
