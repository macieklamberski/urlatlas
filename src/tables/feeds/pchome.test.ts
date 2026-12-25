import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { pchome } from './pchome.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://mypaper.pchome.com.tw/bob/rss?cid=55', { key: 'pchome:category' }],
  ['https://mypaper.pchome.com.tw/carol123/rss?cid=31', { key: 'pchome:category' }],
  ['http://mypaper.pchome.com.tw/carol123/rss?cid=31', { key: 'pchome:category' }],
  ['https://mypaper.pchome.com.tw/carol123/rss', { key: 'pchome:posts' }],
  ['http://mypaper.pchome.com.tw/carol123/rss', { key: 'pchome:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://mypaper.pchome.com.tw/carol123/rss', 'http://mypaper.pchome.com.tw/carol123/rss'],
  [
    'http://mypaper.pchome.com.tw/carol123/rss?cid=31',
    'http://mypaper.pchome.com.tw/carol123/rss?cid=31',
  ],
]

describe('pchome', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(pchome, [value, expected], false)
    })

    it('should return undefined for a paper page', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123'

      expect(pchome.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/category/31'

      expect(pchome.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/post/1234'

      expect(pchome.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without a username', () => {
      const value = 'https://mypaper.pchome.com.tw/rss'

      expect(pchome.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/carol123/rss?cid=31'

      expect(pchome.getFeedHint(value)).toBeUndefined()
    })

    it('should return the posts hint for a username with an underscore', () => {
      const value = 'https://mypaper.pchome.com.tw/carol_123/rss'
      const expected: FeedHint = { key: 'pchome:posts' }

      expect(pchome.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a first segment that is a file at the root', () => {
      const value = 'https://mypaper.pchome.com.tw/oops.htm/rss'

      expect(pchome.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category that is not digits', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/rss?cid=travel'

      expect(pchome.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a paper', () => {
      const value = { username: 'carol123' }
      const expected = 'https://mypaper.pchome.com.tw/carol123/rss'

      expect(pchome.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        username: 'carol123',
        category: '31',
      }
      const expected = 'https://mypaper.pchome.com.tw/carol123/rss?cid=31'

      expect(pchome.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed of a file at the root', () => {
      const value = { username: 'oops.htm' }

      expect(pchome.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the feed of a category that is not digits', () => {
      const value = {
        username: 'carol123',
        category: 'travel',
      }

      expect(pchome.getFeedUrl('category', { values: value })).toBeUndefined()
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

      expect(pchome.getFeedEntry('category', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(pchome, [value, expected], false)
    })

    it('should keep a category feed already on its main URL', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/rss?cid=31'

      expect(pchome.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/carol123/rss'

      expect(pchome.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a first segment that is a file at the root', () => {
      const value = 'http://mypaper.pchome.com.tw/oops.htm/rss'

      expect(pchome.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a category that is not digits', () => {
      const value = 'http://mypaper.pchome.com.tw/carol123/rss?cid=travel'

      expect(pchome.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
