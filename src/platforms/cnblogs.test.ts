import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { cnblogs } from './cnblogs.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['https://www.cnblogs.com/example/rss/', { key: 'cnblogs:posts' }],
  ['http://www.cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['https://cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['http://cnblogs.com/example/rss', { key: 'cnblogs:posts' }],
  ['https://feed.cnblogs.com/blog/u/12345/rss', { key: 'cnblogs:posts' }],
  ['http://feed.cnblogs.com/blog/u/12345/rss/', { key: 'cnblogs:posts' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['http://www.cnblogs.com/example/rss', 'https://www.cnblogs.com/example/rss'],
  ['https://cnblogs.com/example/rss', 'https://www.cnblogs.com/example/rss'],
  ['http://cnblogs.com/example/rss', 'https://www.cnblogs.com/example/rss'],
]

describe('cnblogs', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(cnblogs.feeds.getFeedHint(value)).toEqual(expected)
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
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = { username: 'example' }
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(cnblogs.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should build the posts feed under the username when the blog id is known too', () => {
      const value = {
        username: 'example',
        blogId: '12345',
      }
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(cnblogs.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should encode a space and a slash in the username', () => {
      const value = { username: 'ex ample/x' }
      const expected = 'https://www.cnblogs.com/ex%20ample%2Fx/rss'

      expect(cnblogs.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(cnblogs.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = { username: 'skins.aspx' }

      expect(cnblogs.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed under the username and under the blog id', () => {
      const value = {
        username: 'example',
        blogId: '12345',
      }
      const expected: FeedEntry = {
        uri: ['https://www.cnblogs.com/example/rss', 'https://feed.cnblogs.com/blog/u/12345/rss'],
        hint: { key: 'cnblogs:posts' },
      }

      expect(cnblogs.feeds.getFeedSpellings('posts', value)).toEqual(expected)
    })

    it('should return only the feed under the username without a blog id', () => {
      const value = { username: 'example' }
      const expected: FeedEntry = {
        uri: 'https://www.cnblogs.com/example/rss',
        hint: { key: 'cnblogs:posts' },
      }

      expect(cnblogs.feeds.getFeedSpellings('posts', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [cnblogs])).toBe(expected)
    })

    it('should return undefined for a posts feed already on its main URL', () => {
      const value = 'https://www.cnblogs.com/example/rss'

      expect(getMainFeedUrl(value, [cnblogs])).toBeUndefined()
    })

    it('should return undefined for a posts feed with a trailing slash', () => {
      const value = 'https://www.cnblogs.com/example/rss/'

      expect(getMainFeedUrl(value, [cnblogs])).toBeUndefined()
    })

    it('should return undefined for a feed on the feed host, which names no username', () => {
      const value = 'https://feed.cnblogs.com/blog/u/12345/rss'

      expect(getMainFeedUrl(value, [cnblogs])).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://cnblogs.com/example/'

      expect(getMainFeedUrl(value, [cnblogs])).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'http://cnblogs.com/skins.aspx/rss'

      expect(getMainFeedUrl(value, [cnblogs])).toBeUndefined()
    })
  })
})
