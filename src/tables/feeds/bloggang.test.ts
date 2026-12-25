import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { bloggang } from './bloggang.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bloggang.com/rss', { key: 'bloggang:posts' }],
  ['http://alice.bloggang.com/rss', { key: 'bloggang:posts' }],
  ['https://alice_example.bloggang.com/rss', { key: 'bloggang:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bloggang.com/rss/', { key: 'bloggang:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.bloggang.com/rss/', 'https://alice.bloggang.com/rss'],
]

describe('bloggang', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bloggang, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.bloggang.com/'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path on a blog host', () => {
      const value = 'https://alice.bloggang.com/feed'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on www', () => {
      const value = 'https://www.bloggang.com/rss'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on the apex', () => {
      const value = 'https://bloggang.com/rss'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on the mobile host', () => {
      const value = 'https://m.bloggang.com/rss'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.alice.bloggang.com/rss'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(bloggang.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(bloggang, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = 'https://alice.bloggang.com/'
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.bloggang.com/'
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed on the blog host given for a page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'
      const params = { host: 'alice.bloggang.com' }
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the posts feed from the blog name for a page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'
      const params = { username: 'alice' }
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page on www with the blog name', () => {
      const value = 'http://www.bloggang.com/viewblog.php?id=alice'
      const params = { username: 'alice' }
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page on www', () => {
      const value = 'http://www.bloggang.com/mainblog.php?id=alice'
      const params = { host: 'alice.bloggang.com' }
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://alice.bloggang.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.bloggang.com/rss',
        hint: { key: 'bloggang:posts' },
      }
      const pageFeeds = bloggang.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(bloggang, [value, expected], false)
    })

    it('should keep a posts feed over https', () => {
      const value = 'https://alice.bloggang.com/rss'

      expect(bloggang.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.bloggang.com/rss'

      expect(bloggang.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for the rss path on www', () => {
      const value = 'http://www.bloggang.com/rss'

      expect(bloggang.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(bloggang, [value, expected], true)
      })
    })
  })
})
