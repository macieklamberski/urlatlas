import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { tumblr } from './tumblr.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.tumblr.com/tagged/updates/rss', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/tagged/caf%C3%A9/rss', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/rss', { key: 'tumblr:posts' }],
  ['http://example.tumblr.com/rss', { key: 'tumblr:posts' }],
  ['https://example.tumblr.com/?format=rss', { key: 'tumblr:theme-posts' }],
  ['https://example.tumblr.com/podcast', { key: 'tumblr:podcast' }],
  ['https://example.tumblr.com/podcast/rss', { key: 'tumblr:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.tumblr.com/tagged/updates/rss/', { key: 'tumblr:tag' }],
  ['https://example.tumblr.com/rss/', { key: 'tumblr:posts' }],
]

describe('tumblr', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(tumblr, [value, expected], false)
    })

    it('should return undefined for the format query on a post page', () => {
      const value = 'https://example.tumblr.com/post/123?format=rss'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another format on the blog root', () => {
      const value = 'https://example.tumblr.com/?format=json'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.tumblr.com/post/123'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://example.tumblr.com/tagged/updates'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog root', () => {
      const value = 'https://example.tumblr.com/'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed without a tag', () => {
      const value = 'https://example.tumblr.com/tagged/rss'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a blog on www.tumblr.com', () => {
      const value = 'https://www.tumblr.com/example/rss'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www.tumblr.com', () => {
      const value = 'https://www.tumblr.com/rss'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.tumblr.com/rss'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://tumblr.com/rss'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(tumblr.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(tumblr, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog from its scheme and name', () => {
      const value = {
        scheme: 'https',
        blog: 'example',
      }
      const expected = 'https://example.tumblr.com/rss'

      expect(tumblr.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should write the blog host in lowercase', () => {
      const value = {
        scheme: 'https',
        blog: 'Example',
      }
      const expected = 'https://example.tumblr.com/rss'

      expect(tumblr.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed over https without a scheme', () => {
      const value = { blog: 'example' }
      const expected = 'https://example.tumblr.com/rss'

      expect(tumblr.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of a blog under the scheme of the page', () => {
      const value = 'https://example.tumblr.com/post/123'
      const expected = 'https://example.tumblr.com/rss'
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://example.tumblr.com/'
      const expected = 'http://example.tumblr.com/rss'
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.tumblr.com/tagged/updates'
      const params = {
        blog: 'example',
        tag: 'updates',
      }
      const expected = 'https://example.tumblr.com/tagged/updates/rss'
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should build the theme posts feed of a blog', () => {
      const value = 'https://example.tumblr.com/'
      const expected = 'https://example.tumblr.com/?format=rss'
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedUrl('theme-posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should build the podcast feed of a blog', () => {
      const value = 'https://example.tumblr.com/'
      const expected = 'https://example.tumblr.com/podcast'
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should build the posts feed on the blog host for a www.tumblr.com page', () => {
      const value = 'https://www.tumblr.com/example'
      const expected = 'https://example.tumblr.com/rss'
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: { blog: 'example' } })).toBe(expected)
    })

    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://example.tumblr.com/'
      const expected: FeedEntry = {
        uri: 'https://example.tumblr.com/rss',
        hint: { key: 'tumblr:posts' },
      }
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: { blog: 'example' } })).toEqual(expected)
    })

    it('should return the podcast feed at /podcast and at /podcast/rss', () => {
      const value = 'https://example.tumblr.com/'
      const expected: FeedSpellings = {
        uri: ['https://example.tumblr.com/podcast', 'https://example.tumblr.com/podcast/rss'],
        hint: { key: 'tumblr:podcast' },
      }
      const pageFeeds = tumblr.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: { blog: 'example' } })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a podcast feed under rss as its main URL', () => {
      const value = 'https://example.tumblr.com/podcast/rss'
      const expected = 'https://example.tumblr.com/podcast'

      expect(tumblr.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a posts feed over https', () => {
      const value = 'https://example.tumblr.com/rss'

      expect(tumblr.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a posts feed over http, whose scheme the table keeps', () => {
      const value = 'http://example.tumblr.com/rss'

      expect(tumblr.getMainFeedUrl(value)).toBe(value)
    })
  })
})
