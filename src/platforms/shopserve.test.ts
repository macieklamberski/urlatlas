import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { shopserve } from './shopserve.js'

const feedValues: Array<string> = [
  'https://example.com/hpgen/HPB/rss.xml',
  'https://example.com/shop/hpgen/HPB/rss.xml',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/hpgen/HPB/entries/12.html',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/hpgen/HPB/theme/img/logo.gif',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/shop/hpgen/HPB/categories/3.html',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['shop'] },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.com/smp/item/12',
  'https://example.com/hpgen/other/rss.xml',
]

describe('shopserve', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(shopserve.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a shop under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/hpgen/HPB/rss.xml'

      expect(shopserve.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should build the news feed of a shop under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
      }
      const expected = 'https://example.com/shop/hpgen/HPB/rss.xml'

      expect(shopserve.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/hpgen/HPB/rss.xml'

      expect(shopserve.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should return undefined for the news feed without a host', () => {
      const value = {}

      expect(shopserve.feeds.getFeedUrl('news', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the news feed of a shop with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/hpgen/HPB/rss.xml',
        hint: { key: 'shopserve:news' },
      }

      expect(shopserve.feeds.getFeedEntry('news', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the news feed at the origin of a page', () => {
      const value = 'https://example.com/SHOP/list.php?c_id=1'
      const expected = 'https://example.com/hpgen/HPB/rss.xml'
      const pageFeeds = shopserve.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/hpgen/HPB/rss.xml'
      const pageFeeds = shopserve.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the news feed under a root passed for a page', () => {
      const value = 'https://example.com/shop/SHOP/list.php'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
      }
      const expected = 'https://example.com/shop/hpgen/HPB/rss.xml'
      const pageFeeds = shopserve.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a news feed over http', () => {
      const value = 'http://example.com/hpgen/HPB/rss.xml'

      expect(getMainFeedUrl(value, [shopserve])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = shopserve.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedAnyHostPageValues)('should return undefined for %s on any host', (value) => {
      const options = { isAnyHost: true }

      expect(shopserve.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://example.com/Hpgen/HPB/entries/12.html'
      const options = { isAnyHost: true }
      const page = shopserve.pages.readUrl(value, options)

      expect(page?.key).toBe('asset')
      expect(page?.isLenientMatch).toBe(true)
      expect(page?.values).toEqual({ scheme: 'https', host: 'example.com' })
    })
  })
})
