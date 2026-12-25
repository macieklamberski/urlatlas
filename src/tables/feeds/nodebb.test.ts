import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { nodebb } from './nodebb.js'

const feedValues: Array<string> = [
  'https://example.com/recent.rss',
  'https://example.com/popular.rss',
  'https://example.com/topic/42.rss',
  'https://example.com/forum/category/7.rss',
]

describe('nodebb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(nodebb.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
      }
      const expected = 'https://example.com/topic/42.rss'

      expect(nodebb.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        categoryId: '7',
      }
      const expected = 'https://example.com/category/7.rss'

      expect(nodebb.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the recent feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/recent.rss'

      expect(nodebb.getFeedUrl('recent', { values: value })).toBe(expected)
    })

    it('should build the popular feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/popular.rss'

      expect(nodebb.getFeedUrl('popular', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        topicId: '42',
      }
      const expected = 'https://example.com/forum/topic/42.rss'

      expect(nodebb.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/popular.rss'

      expect(nodebb.getFeedUrl('popular', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a topic with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/topic/42.rss',
        hint: { key: 'nodebb:topic' },
      }

      expect(nodebb.getFeedEntry('topic', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the recent feed at the origin of a topic page', () => {
      const value = 'https://example.com/topic/42/welcome'
      const expected = 'https://example.com/recent.rss'
      const pageFeeds = nodebb.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent')).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/category/7/news'
      const params = { categoryId: '7' }
      const expected = 'http://example.org/category/7.rss'
      const pageFeeds = nodebb.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a recent feed over http', () => {
      const value = 'http://example.com/recent.rss'

      expect(nodebb.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
