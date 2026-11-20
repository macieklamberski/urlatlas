import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { rakutenBlog } from './rakutenBlog.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://api.plaza.rakuten.ne.jp/alicestaff/rss/', { key: 'rakuten-blog:posts' }],
  ['http://api.plaza.rakuten.ne.jp/alicestaff/rss/', { key: 'rakuten-blog:posts' }],
  ['https://api.plaza.rakuten.ne.jp/alicestaff/', { key: 'rakuten-blog:posts' }],
  ['http://api.plaza.rakuten.ne.jp/alicestaff/', { key: 'rakuten-blog:posts' }],
]

const mainUrlCases: Array<[string, string]> = [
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

describe('rakutenBlog', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(rakutenBlog.feeds.getFeedHint(value)).toEqual(expected)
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

      expect(rakutenBlog.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = { username: 'alice staff' }
      const expected = 'https://api.plaza.rakuten.ne.jp/alice%20staff/rss/'

      expect(rakutenBlog.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for the posts feed of a file in place of the username', () => {
      const value = { username: 'robots.txt' }

      expect(rakutenBlog.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(rakutenBlog.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = { username: 'alicestaff' }
      const expected: FeedEntry = {
        uri: 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/',
        hint: { key: 'rakuten-blog:posts' },
      }

      expect(rakutenBlog.feeds.getFeedEntry('posts', value)).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed under /rss/ and at the blog root', () => {
      const value = { username: 'alicestaff' }
      const expected: FeedEntry = {
        uri: [
          'https://api.plaza.rakuten.ne.jp/alicestaff/rss/',
          'https://api.plaza.rakuten.ne.jp/alicestaff/',
        ],
        hint: { key: 'rakuten-blog:posts' },
      }

      expect(rakutenBlog.feeds.getFeedSpellings('posts', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [rakutenBlog])).toBe(expected)
    })

    it('should return undefined for a posts feed already on its main URL', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/'

      expect(getMainFeedUrl(value, [rakutenBlog])).toBeUndefined()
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
})
