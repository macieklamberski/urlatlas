import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { pchome } from './pchome.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://mypaper.pchome.com.tw/bob/rss?cid=55', { key: 'pchome:category' }],
  ['https://mypaper.pchome.com.tw/carol123/rss?cid=31', { key: 'pchome:category' }],
  ['http://mypaper.pchome.com.tw/carol123/rss?cid=31', { key: 'pchome:category' }],
  ['https://mypaper.pchome.com.tw/carol123/rss', { key: 'pchome:posts' }],
  ['http://mypaper.pchome.com.tw/carol123/rss', { key: 'pchome:posts' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['http://mypaper.pchome.com.tw/carol123/rss', 'https://mypaper.pchome.com.tw/carol123/rss'],
  [
    'http://mypaper.pchome.com.tw/carol123/rss?cid=31',
    'https://mypaper.pchome.com.tw/carol123/rss?cid=31',
  ],
]

describe('pchome', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(pchome.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a paper page', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123'

      expect(pchome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/category/31'

      expect(pchome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/post/1234'

      expect(pchome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without a username', () => {
      const value = 'https://mypaper.pchome.com.tw/rss'

      expect(pchome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/carol123/rss?cid=31'

      expect(pchome.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a paper', () => {
      const value = { username: 'carol123' }
      const expected = 'https://mypaper.pchome.com.tw/carol123/rss'

      expect(pchome.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        username: 'carol123',
        category: '31',
      }
      const expected = 'https://mypaper.pchome.com.tw/carol123/rss?cid=31'

      expect(pchome.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = { username: 'carol123' }

      expect(pchome.feeds.getFeedUrl('category', value)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(pchome.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a category with its hint', () => {
      const value = {
        username: 'carol123',
        category: '31',
      }
      const expected: FeedEntry = {
        uri: 'https://mypaper.pchome.com.tw/carol123/rss?cid=31',
        hint: { key: 'pchome:category' },
      }

      expect(pchome.feeds.getFeedEntry('category', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [pchome])).toBe(expected)
    })

    it('should return undefined for a posts feed already on its main URL', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/rss'

      expect(getMainFeedUrl(value, [pchome])).toBeUndefined()
    })

    it('should return undefined for a category feed already on its main URL', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/rss?cid=31'

      expect(getMainFeedUrl(value, [pchome])).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/carol123/rss'

      expect(getMainFeedUrl(value, [pchome])).toBeUndefined()
    })
  })
})
