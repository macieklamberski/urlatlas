import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { rakutenBlog } from './rakutenBlog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://api.plaza.rakuten.ne.jp/alicestaff/rss/', { key: 'rakuten-blog:posts' }],
  ['http://api.plaza.rakuten.ne.jp/alicestaff/rss/', { key: 'rakuten-blog:posts' }],
  ['https://api.plaza.rakuten.ne.jp/alicestaff/', { key: 'rakuten-blog:posts' }],
  ['http://api.plaza.rakuten.ne.jp/alicestaff/', { key: 'rakuten-blog:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://api.plaza.rakuten.ne.jp/alicestaff/',
    'https://api.plaza.rakuten.ne.jp/alicestaff/rss/',
  ],
  ['http://api.plaza.rakuten.ne.jp/alicestaff/', 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/'],
  [
    'http://api.plaza.rakuten.ne.jp/alicestaff/rss/',
    'https://api.plaza.rakuten.ne.jp/alicestaff/rss/',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://plaza.rakuten.co.jp/example/', 'blog', { username: 'example' }],
  ['https://plaza.rakuten.co.jp/example/diary/201107010000/', 'blog', { username: 'example' }],
  ['https://plaza.rakuten.co.jp/Example/', 'blog', { username: 'Example' }],
  ['https://plaza.rakuten.co.jp/another/', 'blog', { username: 'another' }],
  ['https://plaza.rakuten.co.jp/another/diary/', 'blog', { username: 'another' }],
]

const refusedPageValues: Array<string> = [
  'https://plaza.rakuten.co.jp/',
  'https://api.plaza.rakuten.ne.jp/example/rss/',
  'https://plaza.rakuten.co.jp/robots.txt',
  'https://example.com/example/',
  'https://example.com/another/',
  'https://example.com/',
  'not-a-url',
]

describe('rakutenBlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = rakutenBlog.feeds.readUrl(value)

      expect(rakutenBlog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/diary/'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/rss/'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path on the feed host', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/alicestaff/diary/'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/robots.txt'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path under a file in place of the username', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/robots.txt/rss/'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the root of the feed host', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alicestaff/rss/'

      expect(rakutenBlog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = { username: 'alicestaff' }
      const expected = 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/'

      expect(rakutenBlog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = { username: 'alice staff' }
      const expected = 'https://api.plaza.rakuten.ne.jp/alice%20staff/rss/'

      expect(rakutenBlog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed of a file in place of the username', () => {
      const value = { username: 'robots.txt' }

      expect(rakutenBlog.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(rakutenBlog.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = { username: 'alicestaff' }
      const expected: FeedEntry = {
        uri: 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/',
        hint: { key: 'rakuten-blog:posts' },
      }

      expect(rakutenBlog.feeds.getFeedEntry('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed under /rss/ and at the blog root', () => {
      const value = { username: 'alicestaff' }
      const expected: FeedSpellings = {
        uri: [
          'https://api.plaza.rakuten.ne.jp/alicestaff/rss/',
          'https://api.plaza.rakuten.ne.jp/alicestaff/',
        ],
        hint: { key: 'rakuten-blog:posts' },
      }

      expect(rakutenBlog.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = rakutenBlog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [rakutenBlog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/'

      expect(getMainFeedUrl(value, [rakutenBlog])).toBe(value)
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/'

      expect(getMainFeedUrl(value, [rakutenBlog])).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/robots.txt'

      expect(getMainFeedUrl(value, [rakutenBlog])).toBeUndefined()
    })

    it('should return undefined for another path on the feed host', () => {
      const value = 'http://api.plaza.rakuten.ne.jp/alicestaff/diary/'

      expect(getMainFeedUrl(value, [rakutenBlog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = rakutenBlog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(rakutenBlog.pages.readUrl(value)).toBeUndefined()
    })
  })
})
