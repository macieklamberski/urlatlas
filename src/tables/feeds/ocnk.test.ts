import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

      expect(ocnk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed folder without the feed file', () => {
      const value = 'https://example.ocnk.net/rss/'

      expect(ocnk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex domain', () => {
      const value = 'https://ocnk.net/rss/rss.php'

      expect(ocnk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.ocnk.net/rss/rss.php'

      expect(ocnk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on a nested subdomain', () => {
      const value = 'https://a.example.ocnk.net/rss/rss.php'

      expect(ocnk.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on a shop domain', () => {
      const value = 'https://www.example.com/rss/rss.php'

      expect(ocnk.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the feed of the shop a product page is on', () => {
      const value = 'https://example.ocnk.net/product/24'
      const expected = 'https://example.ocnk.net/rss/rss.php'
      const feedUrl = ocnk.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.ocnk.net/'
      const expected = 'http://example.ocnk.net/rss/rss.php'
      const feedUrl = ocnk.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a shop on its own domain', () => {
      const value = 'https://www.example.com/product/24'
      const expected = 'https://www.example.com/rss/rss.php'
      const feedUrl = ocnk.forSite(value)?.getFeedUrl('products', { format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the posts feed of a homepage on its own domain', () => {
      const value = 'https://www.example.com/news-detail/55'
      const expected = 'https://www.example.com/rss.php'
      const feedUrl = ocnk.forSite(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should build the diary feed of a homepage', () => {
      const value = 'https://nimu.salon.tm/'
      const expected = 'https://nimu.salon.tm/rss.php?type=diary'
      const feedUrl = ocnk.forSite(value)?.getFeedUrl('diary')

      expect(feedUrl).toBe(expected)
    })

    it('should return the feed with its format in the hint', () => {
      const value = 'https://example.ocnk.net/'
      const expected: FeedEntry = {
        uri: 'https://example.ocnk.net/rss/rss.php',
        hint: { key: 'ocnk:products', format: 'rdf' },
      }
      const feed = ocnk.forSite(value)?.getFeedEntry('products', { format: 'rdf' })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(ocnk, [value, value], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(ocnk.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
