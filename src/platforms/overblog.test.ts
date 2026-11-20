import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { overblog } from './overblog.js'

const feedClaimCases = [
  'https://alice.over-blog.com/rss',
  'http://alice.over-blog.com/rss',
  'http://alice.over-blog.fr/rss',
  'https://alice.over-blog.ch/rss',
  'https://alice.over-blog.co.uk/rss',
  'https://alice.overblog.com/rss',
  'https://alice.overblog.com/rss/',
  'https://alice.over.blog/rss',
  'https://alice.over.blog/rss/',
]

const feedMainUrlCases = [
  'https://alice.over-blog.com/rss',
  'http://alice.over-blog.fr/rss',
  'https://alice.over.blog/rss',
  'https://example.com/rss',
]

describe('overblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the posts hint of %s', (value) => {
      const expected: FeedHint = { key: 'overblog:posts' }

      expect(overblog.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.over-blog.com/2014/02/example-post.html'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the feed', () => {
      const value = 'https://alice.over-blog.com/rss/articles'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://over-blog.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex of over.blog', () => {
      const value = 'https://over.blog/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.over-blog.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www subdomain of a blog', () => {
      const value = 'https://www.alice.over-blog.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alice.over-blog.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(overblog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(overblog.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed of the blog of a page', () => {
      const value = 'https://alice.over-blog.com/2014/02/example-post.html'
      const expected = 'https://alice.over-blog.com/rss'
      const feedUrl = overblog.feeds.forUrl(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of a page', () => {
      const value = 'http://alice.over-blog.fr/'
      const expected = 'http://alice.over-blog.fr/rss'
      const feedUrl = overblog.feeds.forUrl(value)?.getFeedUrl('posts')

      expect(feedUrl).toBe(expected)
    })

    it('should return the posts feed with its hint', () => {
      const value = 'https://alice.over.blog/'
      const expected: FeedEntry = {
        uri: 'https://alice.over.blog/rss',
        hint: { key: 'overblog:posts' },
      }
      const posts = overblog.feeds.forUrl(value)?.getFeedEntry('posts')

      expect(posts).toEqual(expected)
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(overblog.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [overblog])).toBeUndefined()
    })
  })
})
