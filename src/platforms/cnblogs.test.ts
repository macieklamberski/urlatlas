import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { cnblogs } from './cnblogs.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['http://www.cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['https://feed.cnblogs.com/blog/u/12345/rss', { key: 'cnblogs:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.cnblogs.com/example/rss/', { key: 'cnblogs:posts' }],
  ['https://cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['http://cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['http://feed.cnblogs.com/blog/u/12345/rss/', { key: 'cnblogs:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.cnblogs.com/example/rss', 'https://www.cnblogs.com/example/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://cnblogs.com/example/rss', 'https://www.cnblogs.com/example/rss'],
  ['http://cnblogs.com/example/rss', 'https://www.cnblogs.com/example/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://www.cnblogs.com/someuser/p/123.html', 'blog', { username: 'someuser' }],
  ['https://www.cnblogs.com/example/', 'blog', { username: 'example' }],
  ['https://www.cnblogs.com/example/p/123456.html', 'blog', { username: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://cnblogs.com/example', 'blog', { username: 'example' }],
  ['http://cnblogs.com/example', 'blog', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://www.cnblogs.com/',
  'https://www.cnblogs.com/skins.aspx',
  'https://example.com/someuser',
  'https://example.com/user',
  'https://example.com/',
  'not-a-url',
]

describe('cnblogs', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = cnblogs.feeds.readUrl(value)

      expect(cnblogs.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://www.cnblogs.com/example/'

      expect(cnblogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog id path on the feed host without the feed', () => {
      const value = 'https://feed.cnblogs.com/blog/u/12345'

      expect(cnblogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username feed path on the feed host', () => {
      const value = 'https://feed.cnblogs.com/example/rss'

      expect(cnblogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog id feed path on the page host', () => {
      const value = 'https://www.cnblogs.com/blog/u/12345/rss'

      expect(cnblogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/example/rss'

      expect(cnblogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://www.cnblogs.com/skins.aspx/rss'

      expect(cnblogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(cnblogs.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = { username: 'example' }
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(cnblogs.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed under the username when the blog id is known too', () => {
      const value = {
        username: 'example',
        blogId: '12345',
      }
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(cnblogs.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should encode a space and a slash in the username', () => {
      const value = { username: 'ex ample/x' }
      const expected = 'https://www.cnblogs.com/ex%20ample%2Fx/rss'

      expect(cnblogs.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(cnblogs.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = { username: 'skins.aspx' }

      expect(cnblogs.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed under the username alone when the blog id is known too', () => {
      const value = {
        username: 'example',
        blogId: '12345',
      }
      const expected: FeedEntry = {
        uri: 'https://www.cnblogs.com/example/rss',
        hint: { key: 'cnblogs:posts' },
      }

      expect(cnblogs.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should return the posts feed under the blog id without a username', () => {
      const value = { blogId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://feed.cnblogs.com/blog/u/12345/rss',
        hint: { key: 'cnblogs:posts' },
      }

      expect(cnblogs.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should return only the feed under the username without a blog id', () => {
      const value = { username: 'example' }
      const expected: FeedEntry = {
        uri: 'https://www.cnblogs.com/example/rss',
        hint: { key: 'cnblogs:posts' },
      }

      expect(cnblogs.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = cnblogs.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [cnblogs])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://www.cnblogs.com/example/rss'

      expect(getMainFeedUrl(value, [cnblogs])).toBe(value)
    })

    it('should write a posts feed with a trailing slash as its main URL', () => {
      const value = 'https://www.cnblogs.com/example/rss/'
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(getMainFeedUrl(value, [cnblogs])).toBe(expected)
    })

    it('should keep a feed on the feed host, which names no username, on its own main URL', () => {
      const value = 'https://feed.cnblogs.com/blog/u/12345/rss'

      expect(getMainFeedUrl(value, [cnblogs])).toBe(value)
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://cnblogs.com/example/'

      expect(getMainFeedUrl(value, [cnblogs])).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'http://cnblogs.com/skins.aspx/rss'

      expect(getMainFeedUrl(value, [cnblogs])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [cnblogs])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = cnblogs.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(cnblogs.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = cnblogs.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
