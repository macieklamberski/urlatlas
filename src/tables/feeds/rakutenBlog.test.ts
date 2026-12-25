import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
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
  ['http://api.plaza.rakuten.ne.jp/alicestaff/', 'http://api.plaza.rakuten.ne.jp/alicestaff/rss/'],
  [
    'http://api.plaza.rakuten.ne.jp/alicestaff/rss/',
    'http://api.plaza.rakuten.ne.jp/alicestaff/rss/',
  ],
]

describe('rakutenBlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(rakutenBlog, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/diary/'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/rss/'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path on the feed host', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/alicestaff/diary/'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/robots.txt'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path under a file in place of the username', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/robots.txt/rss/'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the root of the feed host', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alicestaff/rss/'

      expect(rakutenBlog.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = { username: 'alicestaff' }
      const expected = 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/'

      expect(rakutenBlog.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed of a file in place of the username', () => {
      const value = { username: 'robots.txt' }

      expect(rakutenBlog.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = { username: 'alicestaff' }
      const expected: FeedEntry = {
        uri: 'https://api.plaza.rakuten.ne.jp/alicestaff/rss/',
        hint: { key: 'rakuten-blog:posts' },
      }

      expect(rakutenBlog.getFeedEntry('posts', { values: value })).toEqual(expected)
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

      expect(rakutenBlog.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(rakutenBlog, [value, expected], false)
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://plaza.rakuten.co.jp/alicestaff/'

      expect(rakutenBlog.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'https://api.plaza.rakuten.ne.jp/robots.txt'

      expect(rakutenBlog.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for another path on the feed host', () => {
      const value = 'http://api.plaza.rakuten.ne.jp/alicestaff/diary/'

      expect(rakutenBlog.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
