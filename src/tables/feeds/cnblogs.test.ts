import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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
  ['http://www.cnblogs.com/example/rss', 'http://www.cnblogs.com/example/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://cnblogs.com/example/rss', 'https://www.cnblogs.com/example/rss'],
  ['http://cnblogs.com/example/rss', 'http://www.cnblogs.com/example/rss'],
]

describe('cnblogs', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(cnblogs, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://www.cnblogs.com/example/'

      expect(cnblogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog id path on the feed host without the feed', () => {
      const value = 'https://feed.cnblogs.com/blog/u/12345'

      expect(cnblogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username feed path on the feed host', () => {
      const value = 'https://feed.cnblogs.com/example/rss'

      expect(cnblogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog id feed path on the page host', () => {
      const value = 'https://www.cnblogs.com/blog/u/12345/rss'

      expect(cnblogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/example/rss'

      expect(cnblogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://www.cnblogs.com/skins.aspx/rss'

      expect(cnblogs.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(cnblogs, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = { username: 'example' }
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(cnblogs.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed under the username when the blog id is known too', () => {
      const value = {
        username: 'example',
        blogId: '12345',
      }
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(cnblogs.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for a username with a dot', () => {
      const value = { username: 'skins.aspx' }

      expect(cnblogs.getFeedUrl('posts', { values: value })).toBeUndefined()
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

      expect(cnblogs.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should return the posts feed under the blog id without a username', () => {
      const value = { blogId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://feed.cnblogs.com/blog/u/12345/rss',
        hint: { key: 'cnblogs:posts' },
      }

      expect(cnblogs.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should return only the feed under the username without a blog id', () => {
      const value = { username: 'example' }
      const expected: FeedEntry = {
        uri: 'https://www.cnblogs.com/example/rss',
        hint: { key: 'cnblogs:posts' },
      }

      expect(cnblogs.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(cnblogs, [value, expected], false)
    })

    it('should write a posts feed with a trailing slash as its main URL', () => {
      const value = 'https://www.cnblogs.com/example/rss/'
      const expected = 'https://www.cnblogs.com/example/rss'

      expect(cnblogs.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a feed on the feed host, which names no username, on its own main URL', () => {
      const value = 'https://feed.cnblogs.com/blog/u/12345/rss'

      expect(cnblogs.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://cnblogs.com/example/'

      expect(cnblogs.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'http://cnblogs.com/skins.aspx/rss'

      expect(cnblogs.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(cnblogs, [value, expected], true)
      })
    })
  })
})
