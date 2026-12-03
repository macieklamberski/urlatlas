import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { pchome } from './pchome.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://mypaper.pchome.com.tw/bob/rss?cid=55', { key: 'pchome:category' }],
  ['https://mypaper.pchome.com.tw/carol123/rss?cid=31', { key: 'pchome:category' }],
  ['http://mypaper.pchome.com.tw/carol123/rss?cid=31', { key: 'pchome:category' }],
  ['https://mypaper.pchome.com.tw/carol123/rss', { key: 'pchome:posts' }],
  ['http://mypaper.pchome.com.tw/carol123/rss', { key: 'pchome:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://mypaper.pchome.com.tw/carol123/rss', 'https://mypaper.pchome.com.tw/carol123/rss'],
  [
    'http://mypaper.pchome.com.tw/carol123/rss?cid=31',
    'https://mypaper.pchome.com.tw/carol123/rss?cid=31',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://mypaper.pchome.com.tw/alice',
    'paper',
    { host: 'mypaper.pchome.com.tw', username: 'alice', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/post/1312381664',
    'paper',
    {
      host: 'mypaper.pchome.com.tw',
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://mypaper.m.pchome.com.tw/alice',
    'paper',
    { host: 'mypaper.m.pchome.com.tw', username: 'alice', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/category/14',
    'category',
    { host: 'mypaper.pchome.com.tw', username: 'alice', category: '14', scheme: 'https' },
  ],
  [
    'https://mypaper.m.pchome.com.tw/alice/category/14',
    'category',
    { host: 'mypaper.m.pchome.com.tw', username: 'alice', category: '14', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/Alice_01',
    'paper',
    { host: 'mypaper.pchome.com.tw', username: 'Alice_01', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/category/new',
    'paper',
    {
      host: 'mypaper.pchome.com.tw',
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/category',
    'paper',
    { host: 'mypaper.pchome.com.tw', username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://mypaper.pchome.com.tw/',
  'https://mypaper.pchome.com.tw/oops.htm',
  'https://www.pchome.com.tw/alice',
  'https://example.com/alice',
  'not-a-url',
]

describe('pchome', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = pchome.feeds.readUrl(value)

      expect(pchome.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

    it('should return the posts hint for a username with an underscore', () => {
      const value = 'https://mypaper.pchome.com.tw/carol_123/rss'
      const expected: FeedHint = { key: 'pchome:posts' }

      expect(pchome.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a first segment that is a file at the root', () => {
      const value = 'https://mypaper.pchome.com.tw/oops.htm/rss'

      expect(pchome.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category that is not digits', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/rss?cid=travel'

      expect(pchome.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a paper', () => {
      const value = { username: 'carol123' }
      const expected = 'https://mypaper.pchome.com.tw/carol123/rss'

      expect(pchome.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        username: 'carol123',
        category: '31',
      }
      const expected = 'https://mypaper.pchome.com.tw/carol123/rss?cid=31'

      expect(pchome.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = { username: 'carol123' }

      expect(pchome.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(pchome.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the posts feed of a file at the root', () => {
      const value = { username: 'oops.htm' }

      expect(pchome.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the feed of a category that is not digits', () => {
      const value = {
        username: 'carol123',
        category: 'travel',
      }

      expect(pchome.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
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

      expect(pchome.feeds.getFeedEntry('category', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = pchome.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pchome])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/rss'

      expect(getMainFeedUrl(value, [pchome])).toBe(value)
    })

    it('should keep a category feed already on its main URL', () => {
      const value = 'https://mypaper.pchome.com.tw/carol123/rss?cid=31'

      expect(getMainFeedUrl(value, [pchome])).toBe(value)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/carol123/rss'

      expect(getMainFeedUrl(value, [pchome])).toBeUndefined()
    })

    it('should return undefined for a first segment that is a file at the root', () => {
      const value = 'http://mypaper.pchome.com.tw/oops.htm/rss'

      expect(getMainFeedUrl(value, [pchome])).toBeUndefined()
    })

    it('should return undefined for a category that is not digits', () => {
      const value = 'http://mypaper.pchome.com.tw/carol123/rss?cid=travel'

      expect(getMainFeedUrl(value, [pchome])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://mypaper.pchome.com.tw/alice/Category/14'
      const expected = 'category'
      const page = pchome.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = pchome.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(pchome.pages.readUrl(value)).toBeUndefined()
    })
  })
})
