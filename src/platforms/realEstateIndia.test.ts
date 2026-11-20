import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { realEstateIndia } from './realEstateIndia.js'

const feedValues: Array<string> = [
  'https://www.example.com/property.rss',
  'http://example.org/property.rss',
]

describe('realEstateIndia', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(realEstateIndia.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the properties feed of a site', () => {
      const value = { root: 'https://www.example.com' }
      const expected = 'https://www.example.com/property.rss'

      expect(realEstateIndia.feeds.getFeedUrl('properties', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org' }
      const expected = 'http://example.org/property.rss'

      expect(realEstateIndia.feeds.getFeedUrl('properties', value)).toBe(expected)
    })

    it('should return undefined for the properties feed without a root', () => {
      const value = {}

      expect(realEstateIndia.feeds.getFeedUrl('properties', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the properties feed with its hint', () => {
      const value = { root: 'https://www.example.com' }
      const expected: FeedEntry = {
        uri: 'https://www.example.com/property.rss',
        hint: { key: 'real-estate-india:properties' },
      }

      expect(realEstateIndia.feeds.getFeedEntry('properties', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the properties feed at the origin of a page', () => {
      const value = 'https://www.example.com/sell/3-bhk-flat-sector-89-gurgaon-1234567.htm'
      const expected = 'https://www.example.com/property.rss'
      const pageFeeds = realEstateIndia.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('properties')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a properties feed over http', () => {
      const value = 'http://www.example.com/property.rss'

      expect(getMainFeedUrl(value, [realEstateIndia])).toBeUndefined()
    })
  })
})
