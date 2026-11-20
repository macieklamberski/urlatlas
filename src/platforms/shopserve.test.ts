import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { shopserve } from './shopserve.js'

const feedValues: Array<string> = [
  'https://example.com/hpgen/HPB/rss.xml',
  'https://example.com/shop/hpgen/HPB/rss.xml',
]

describe('shopserve', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(shopserve.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a shop under a root', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/hpgen/HPB/rss.xml'

      expect(shopserve.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.com/' }
      const expected = 'https://example.com/hpgen/HPB/rss.xml'

      expect(shopserve.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should build the news feed of a shop under a root with a base path', () => {
      const value = { root: 'https://example.com/shop/' }
      const expected = 'https://example.com/shop/hpgen/HPB/rss.xml'

      expect(shopserve.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org' }
      const expected = 'http://example.org/hpgen/HPB/rss.xml'

      expect(shopserve.feeds.getFeedUrl('news', value)).toBe(expected)
    })

    it('should return undefined for the news feed without a root', () => {
      const value = {}

      expect(shopserve.feeds.getFeedUrl('news', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the news feed of a shop with its hint', () => {
      const value = { root: 'https://example.com' }
      const expected: FeedEntry = {
        uri: 'https://example.com/hpgen/HPB/rss.xml',
        hint: { key: 'shopserve:news' },
      }

      expect(shopserve.feeds.getFeedEntry('news', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the news feed at the origin of a page', () => {
      const value = 'https://example.com/SHOP/list.php?c_id=1'
      const expected = 'https://example.com/hpgen/HPB/rss.xml'
      const pageFeeds = shopserve.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/hpgen/HPB/rss.xml'
      const pageFeeds = shopserve.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the news feed under a root passed for a page', () => {
      const value = 'https://example.com/shop/SHOP/list.php'
      const params = { root: 'https://example.com/shop/' }
      const expected = 'https://example.com/shop/hpgen/HPB/rss.xml'
      const pageFeeds = shopserve.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news', params)).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a news feed over http', () => {
      const value = 'http://example.com/hpgen/HPB/rss.xml'

      expect(getMainFeedUrl(value, [shopserve])).toBeUndefined()
    })
  })
})
