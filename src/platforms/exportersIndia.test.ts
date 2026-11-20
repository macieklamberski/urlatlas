import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { exportersIndia } from './exportersIndia.js'

const feedValues: Array<string> = [
  'https://www.example.com/products.rss',
  'https://www.example.com/services.rss',
  'http://example.org/products.rss',
]

describe('exportersIndia', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(exportersIndia.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the products feed of a site', () => {
      const value = { root: 'https://www.example.com' }
      const expected = 'https://www.example.com/products.rss'

      expect(exportersIndia.feeds.getFeedUrl('products', value)).toBe(expected)
    })

    it('should build the services feed of a site', () => {
      const value = { root: 'https://www.example.com' }
      const expected = 'https://www.example.com/services.rss'

      expect(exportersIndia.feeds.getFeedUrl('services', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org' }
      const expected = 'http://example.org/products.rss'

      expect(exportersIndia.feeds.getFeedUrl('products', value)).toBe(expected)
    })

    it('should return undefined for the products feed without a root', () => {
      const value = {}

      expect(exportersIndia.feeds.getFeedUrl('products', value)).toBeUndefined()
    })

    it('should return undefined for the services feed without a root', () => {
      const value = {}

      expect(exportersIndia.feeds.getFeedUrl('services', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the products feed with its hint', () => {
      const value = { root: 'https://www.example.com' }
      const expected: FeedEntry = {
        uri: 'https://www.example.com/products.rss',
        hint: { key: 'exporters-india:products' },
      }

      expect(exportersIndia.feeds.getFeedEntry('products', value)).toEqual(expected)
    })

    it('should return the services feed with its hint', () => {
      const value = { root: 'https://www.example.com' }
      const expected: FeedEntry = {
        uri: 'https://www.example.com/services.rss',
        hint: { key: 'exporters-india:services' },
      }

      expect(exportersIndia.feeds.getFeedEntry('services', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the products feed at the origin of a page', () => {
      const value = 'https://www.example.com/cobalt-octoate.htm'
      const expected = 'https://www.example.com/products.rss'
      const pageFeeds = exportersIndia.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('products')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a products feed over http', () => {
      const value = 'http://www.example.com/products.rss'

      expect(getMainFeedUrl(value, [exportersIndia])).toBeUndefined()
    })
  })
})
