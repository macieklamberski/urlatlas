import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { skycms } from './skycms.js'

describe('skycms', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a page feed, which names no platform', () => {
      const value = 'https://example.com/rss/2503/miasto-i-gmina.html'

      expect(skycms.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page', () => {
      const value = 'https://example.com/2503/miasto-i-gmina.html'

      expect(skycms.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a page', () => {
      const value = 'https://example.com/2503/miasto-i-gmina.html'
      const params = {
        pageId: '2503',
        slug: 'miasto-i-gmina',
      }
      const expected = 'https://example.com/rss/2503/miasto-i-gmina.html'
      const pageFeeds = skycms.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('page', params, 'rss')).toBe(expected)
    })

    it('should keep the scheme and host of an http page', () => {
      const value = 'http://bip.example.org/2571/ogloszenia.html?page=2'
      const params = {
        pageId: '2571',
        slug: 'ogloszenia',
      }
      const expected = 'http://bip.example.org/rss/2571/ogloszenia.html'
      const pageFeeds = skycms.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('page', params, 'rss')).toBe(expected)
    })

    it('should encode a non-ASCII slug', () => {
      const value = 'https://example.com/'
      const params = {
        pageId: '2503',
        slug: 'zażółć',
      }
      const expected = 'https://example.com/rss/2503/za%C5%BC%C3%B3%C5%82%C4%87.html'
      const pageFeeds = skycms.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('page', params, 'rss')).toBe(expected)
    })

    it('should return undefined for a page without a slug', () => {
      const value = 'https://example.com/'
      const params = { pageId: '2503' }
      const pageFeeds = skycms.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('page', params, 'rss')).toBeUndefined()
    })

    it('should return undefined without a page', () => {
      const value = {
        pageId: '2503',
        slug: 'miasto-i-gmina',
      }

      expect(skycms.feeds.getFeedUrl('page', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a page with the format in its hint', () => {
      const value = 'https://example.com/2503/miasto-i-gmina.html'
      const params = {
        pageId: '2503',
        slug: 'miasto-i-gmina',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/2503/miasto-i-gmina.html',
        hint: { key: 'skycms:page', format: 'rss' },
      }
      const pageFeeds = skycms.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('page', params, 'rss')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a page feed', () => {
      const value = 'http://example.com/rss/2503/miasto-i-gmina.html'

      expect(getMainFeedUrl(value, [skycms])).toBeUndefined()
    })
  })
})
