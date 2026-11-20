import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { tourTravelWorld } from './tourTravelWorld.js'

const feedValues: Array<string> = [
  'https://www.example.com/tour-packages.rss',
  'http://example.org/tour-packages.rss',
]

describe('tourTravelWorld', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(tourTravelWorld.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the tour packages feed of a site', () => {
      const value = { root: 'https://www.example.com' }
      const expected = 'https://www.example.com/tour-packages.rss'

      expect(tourTravelWorld.feeds.getFeedUrl('tour-packages', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org' }
      const expected = 'http://example.org/tour-packages.rss'

      expect(tourTravelWorld.feeds.getFeedUrl('tour-packages', value)).toBe(expected)
    })

    it('should return undefined for the tour packages feed without a root', () => {
      const value = {}

      expect(tourTravelWorld.feeds.getFeedUrl('tour-packages', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the tour packages feed with its hint', () => {
      const value = { root: 'https://www.example.com' }
      const expected: FeedEntry = {
        uri: 'https://www.example.com/tour-packages.rss',
        hint: { key: 'tour-travel-world:tour-packages' },
      }

      expect(tourTravelWorld.feeds.getFeedEntry('tour-packages', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the tour packages feed at the origin of a page', () => {
      const value = 'https://www.example.com/tour-packages/kashmir-tour.htm'
      const expected = 'https://www.example.com/tour-packages.rss'
      const pageFeeds = tourTravelWorld.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tour-packages')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a tour packages feed over http', () => {
      const value = 'http://www.example.com/tour-packages.rss'

      expect(getMainFeedUrl(value, [tourTravelWorld])).toBeUndefined()
    })
  })
})
