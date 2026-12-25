import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../../types.js'
import { netcrew } from './netcrew.js'

const feedValues: Array<string> = [
  'https://example.com/rss/10/list1.xml',
  'https://example.com/rss/20/list1.xml',
]

describe('netcrew', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(netcrew.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for the RSS 2.0 spelling of the updates feed', () => {
      const value = 'https://example.com/rss/20/list1.xml'

      expect(netcrew.getMainFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 1.0 spelling of the updates feed under a root', () => {
      const value = netcrew.getFeedUrl('updates', {
        values: { scheme: 'https', host: 'example.com' },
      })
      const expected = 'https://example.com/rss/10/list1.xml'

      expect(value).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the RSS 1.0 and RSS 2.0 spellings under a root', () => {
      const value = netcrew.getFeedSpellings('updates', {
        values: {
          scheme: 'https',
          host: 'example.com',
        },
      })
      const expected: FeedSpellings = {
        uri: ['https://example.com/rss/10/list1.xml', 'https://example.com/rss/20/list1.xml'],
        hint: { key: 'netcrew:updates' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should list both spellings at the origin of the home page', () => {
      const value = 'https://example.com/'
      const expected: FeedSpellings = {
        uri: ['https://example.com/rss/10/list1.xml', 'https://example.com/rss/20/list1.xml'],
        hint: { key: 'netcrew:updates' },
      }
      const feed = netcrew.forSite(value)?.getFeedSpellings('updates')

      expect(feed).toEqual(expected)
    })

    it('should keep the scheme and host of the index page', () => {
      const value = 'http://www.example.com/index.html'
      const expected: FeedSpellings = {
        uri: ['http://www.example.com/rss/10/list1.xml', 'http://www.example.com/rss/20/list1.xml'],
        hint: { key: 'netcrew:updates' },
      }
      const feed = netcrew.forSite(value)?.getFeedSpellings('updates')

      expect(feed).toEqual(expected)
    })

    it('should build the RSS 1.0 spelling at the origin of a section page', () => {
      const value = 'https://example.com/soshiki/12/'
      const expected = 'https://example.com/rss/10/list1.xml'
      const feedUrl = netcrew.forSite(value)?.getFeedUrl('updates')

      expect(feedUrl).toBe(expected)
    })
  })
})
