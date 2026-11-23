import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { tumblr } from './tumblr.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.tumblr.com/tagged/updates/rss', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/tagged/updates/rss/', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/tagged/caf%C3%A9/rss', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/rss', { key: 'tumblr:posts' }],
  ['https://example.tumblr.com/rss/', { key: 'tumblr:posts' }],
  ['http://example.tumblr.com/rss', { key: 'tumblr:posts' }],
  ['https://example.tumblr.com/?format=rss', { key: 'tumblr:theme-posts' }],
  ['https://example.tumblr.com/podcast', { key: 'tumblr:podcast' }],
  ['https://example.tumblr.com/podcast/rss', { key: 'tumblr:podcast' }],
]

describe('tumblr', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(tumblr.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog feed on a www subdomain', () => {
      const value = 'https://www.example.tumblr.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the format query on a post page', () => {
      const value = 'https://example.tumblr.com/post/123?format=rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another format on the blog root', () => {
      const value = 'https://example.tumblr.com/?format=json'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.tumblr.com/post/123'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://example.tumblr.com/tagged/updates'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog root', () => {
      const value = 'https://example.tumblr.com/'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed without a tag', () => {
      const value = 'https://example.tumblr.com/tagged/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a blog on www.tumblr.com', () => {
      const value = 'https://www.tumblr.com/example/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www.tumblr.com', () => {
      const value = 'https://www.tumblr.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.tumblr.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://tumblr.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(tumblr.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog from its scheme and host', () => {
      const value = {
        scheme: 'https',
        host: 'example.tumblr.com',
      }
      const expected = 'https://example.tumblr.com/rss'

      expect(tumblr.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for the posts feed without a scheme', () => {
      const value = { host: 'example.tumblr.com' }

      expect(tumblr.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a host', () => {
      const value = {}

      expect(tumblr.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed of the blog a post page is on', () => {
      const value = 'https://example.tumblr.com/post/123'
      const expected = 'https://example.tumblr.com/rss'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://example.tumblr.com/'
      const expected = 'http://example.tumblr.com/rss'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.tumblr.com/tagged/updates'
      const params = { tag: 'updates' }
      const expected = 'https://example.tumblr.com/tagged/updates/rss'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should encode a non-ASCII tag', () => {
      const value = 'https://example.tumblr.com/'
      const params = { tag: 'café' }
      const expected = 'https://example.tumblr.com/tagged/caf%C3%A9/rss'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://example.tumblr.com/'
      const params = {}
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBeUndefined()
    })

    it('should build the theme posts feed of a blog', () => {
      const value = 'https://example.tumblr.com/'
      const expected = 'https://example.tumblr.com/?format=rss'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('theme-posts')).toBe(expected)
    })

    it('should build the podcast feed of a blog', () => {
      const value = 'https://example.tumblr.com/'
      const expected = 'https://example.tumblr.com/podcast'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the posts feed on a blog host passed for a www.tumblr.com page', () => {
      const value = 'https://www.tumblr.com/example'
      const params = { host: 'example.tumblr.com' }
      const expected = 'https://example.tumblr.com/rss'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should build the tag feed on a blog host passed for a www.tumblr.com page', () => {
      const value = 'https://www.tumblr.com/example/tagged/updates'
      const params = {
        host: 'example.tumblr.com',
        tag: 'updates',
      }
      const expected = 'https://example.tumblr.com/tagged/updates/rss'
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://example.tumblr.com/'
      const expected: FeedEntry = {
        uri: 'https://example.tumblr.com/rss',
        hint: { key: 'tumblr:posts' },
      }
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })

    it('should return the podcast feed at /podcast and at /podcast/rss', () => {
      const value = 'https://example.tumblr.com/'
      const expected: FeedEntry = {
        uri: ['https://example.tumblr.com/podcast', 'https://example.tumblr.com/podcast/rss'],
        hint: { key: 'tumblr:podcast' },
      }
      const pageFeeds = tumblr.feeds.forUrl(value)

      expect(pageFeeds?.getFeedSpellings('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a podcast feed under rss as its main URL', () => {
      const value = 'https://example.tumblr.com/podcast/rss'
      const expected = 'https://example.tumblr.com/podcast'

      expect(getMainFeedUrl(value, [tumblr])).toBe(expected)
    })

    it('should return undefined for a posts feed over https', () => {
      const value = 'https://example.tumblr.com/rss'

      expect(getMainFeedUrl(value, [tumblr])).toBeUndefined()
    })

    it('should return undefined for a posts feed over http, whose scheme the table keeps', () => {
      const value = 'http://example.tumblr.com/rss'

      expect(getMainFeedUrl(value, [tumblr])).toBeUndefined()
    })

    it('should return undefined for a podcast feed already on its main URL', () => {
      const value = 'https://example.tumblr.com/podcast'

      expect(getMainFeedUrl(value, [tumblr])).toBeUndefined()
    })

    it('should return undefined for a blog feed on a www subdomain', () => {
      const value = 'https://www.example.tumblr.com/rss'

      expect(getMainFeedUrl(value, [tumblr])).toBeUndefined()
    })
  })
})
