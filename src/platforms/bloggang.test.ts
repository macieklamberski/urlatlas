import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bloggang } from './bloggang.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://alice.bloggang.com/rss', { key: 'bloggang:posts' }],
  ['http://alice.bloggang.com/rss', { key: 'bloggang:posts' }],
  ['https://alice.bloggang.com/rss/', { key: 'bloggang:posts' }],
  ['https://alice_example.bloggang.com/rss', { key: 'bloggang:posts' }],
]

describe('bloggang', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(bloggang.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.bloggang.com/'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path on a blog host', () => {
      const value = 'https://alice.bloggang.com/feed'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on www', () => {
      const value = 'https://www.bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on the apex', () => {
      const value = 'https://bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on the mobile host', () => {
      const value = 'https://m.bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.alice.bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = 'https://alice.bloggang.com/'
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.bloggang.com/'
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed on the blog host given for a page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'
      const params = { host: 'alice.bloggang.com' }
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should keep the scheme of an http page on www', () => {
      const value = 'http://www.bloggang.com/mainblog.php?id=alice'
      const params = { host: 'alice.bloggang.com' }
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should return undefined without the page of a blog', () => {
      const value = 'posts'

      expect(bloggang.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://alice.bloggang.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.bloggang.com/rss',
        hint: { key: 'bloggang:posts' },
      }
      const pageFeeds = bloggang.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over https', () => {
      const value = 'https://alice.bloggang.com/rss'

      expect(getMainFeedUrl(value, [bloggang])).toBeUndefined()
    })

    it('should return undefined for a posts feed over http', () => {
      const value = 'http://alice.bloggang.com/rss'

      expect(getMainFeedUrl(value, [bloggang])).toBeUndefined()
    })

    it('should return undefined for the rss path on www', () => {
      const value = 'http://www.bloggang.com/rss'

      expect(getMainFeedUrl(value, [bloggang])).toBeUndefined()
    })
  })
})
