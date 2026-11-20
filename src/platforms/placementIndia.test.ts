import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { placementIndia } from './placementIndia.js'

const feedValues: Array<string> = [
  'https://www.example.com/vacancy.rss',
  'https://www.example.com/vacancy_1234567.rss',
  'http://example.org/vacancy.rss',
]

describe('placementIndia', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(placementIndia.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the vacancies feed of a site', () => {
      const value = { root: 'https://www.example.com' }
      const expected = 'https://www.example.com/vacancy.rss'

      expect(placementIndia.feeds.getFeedUrl('vacancy', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org' }
      const expected = 'http://example.org/vacancy.rss'

      expect(placementIndia.feeds.getFeedUrl('vacancy', value)).toBe(expected)
    })

    it('should return undefined for the vacancies feed without a root', () => {
      const value = {}

      expect(placementIndia.feeds.getFeedUrl('vacancy', value)).toBeUndefined()
    })

    it('should build the feed of a job opening', () => {
      const value = {
        root: 'https://www.example.com',
        id: '1234567',
      }
      const expected = 'https://www.example.com/vacancy_1234567.rss'

      expect(placementIndia.feeds.getFeedUrl('job-opening', value)).toBe(expected)
    })

    it('should return undefined for the job opening feed without an id', () => {
      const value = { root: 'https://www.example.com' }

      expect(placementIndia.feeds.getFeedUrl('job-opening', value)).toBeUndefined()
    })

    it('should return undefined for the job opening feed without a root', () => {
      const value = { id: '1234567' }

      expect(placementIndia.feeds.getFeedUrl('job-opening', value)).toBeUndefined()
    })

    it('should return undefined for the job opening feed of an id that is not digits', () => {
      const value = {
        root: 'https://www.example.com',
        id: 'python-developer',
      }

      expect(placementIndia.feeds.getFeedUrl('job-opening', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the vacancies feed with its hint', () => {
      const value = { root: 'https://www.example.com' }
      const expected: FeedEntry = {
        uri: 'https://www.example.com/vacancy.rss',
        hint: { key: 'placement-india:vacancy' },
      }

      expect(placementIndia.feeds.getFeedEntry('vacancy', value)).toEqual(expected)
    })

    it('should return the feed of a job opening with its hint', () => {
      const value = {
        root: 'https://www.example.com',
        id: '1234567',
      }
      const expected: FeedEntry = {
        uri: 'https://www.example.com/vacancy_1234567.rss',
        hint: { key: 'placement-india:job-opening' },
      }

      expect(placementIndia.feeds.getFeedEntry('job-opening', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the vacancies feed at the origin of a page', () => {
      const value = 'https://www.example.com/job-openings-for-python-developer-jaipur-1234567.htm'
      const expected = 'https://www.example.com/vacancy.rss'
      const pageFeeds = placementIndia.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('vacancy')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a vacancies feed over http', () => {
      const value = 'http://www.example.com/vacancy.rss'

      expect(getMainFeedUrl(value, [placementIndia])).toBeUndefined()
    })
  })
})
