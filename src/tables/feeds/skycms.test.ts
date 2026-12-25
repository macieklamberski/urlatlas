import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { skycms } from './skycms.js'

describe('skycms', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a page feed, which names no platform', () => {
      const value = 'https://example.com/rss/2503/miasto-i-gmina.html'

      expect(skycms.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page', () => {
      const value = 'https://example.com/2503/miasto-i-gmina.html'

      expect(skycms.getFeedHint(value)).toBeUndefined()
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
      const pageFeeds = skycms.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme and host of an http page', () => {
      const value = 'http://bip.example.org/2571/ogloszenia.html?page=2'
      const params = {
        pageId: '2571',
        slug: 'ogloszenia',
      }
      const expected = 'http://bip.example.org/rss/2571/ogloszenia.html'
      const pageFeeds = skycms.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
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
      const pageFeeds = skycms.forSite(value)

      expect(pageFeeds?.getFeedEntry('page', { values: params, format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a page feed', () => {
      const value = 'http://example.com/rss/2503/miasto-i-gmina.html'

      expect(skycms.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
