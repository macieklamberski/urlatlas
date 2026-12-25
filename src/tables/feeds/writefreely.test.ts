import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { writefreely } from './writefreely.js'

const feedValues: Array<string> = [
  'https://example.com/feed/',
  'https://example.com/alice/feed/',
  'https://example.com/read/feed/',
  'https://example.com/alice/tag:travel/feed/',
  'https://example.com/tag:travel/feed/',
]

describe('writefreely', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(writefreely.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a blog on a multi-user instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        blog: 'alice',
      }
      const expected = 'https://example.com/alice/feed/'

      expect(writefreely.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of the one blog at the root of a single-user instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/'

      expect(writefreely.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the blog feed under a base', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['write'],
        blog: 'alice',
      }
      const expected = 'http://example.org/write/alice/feed/'

      expect(writefreely.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        blog: 'alice',
        tag: 'travel',
      }
      const expected = 'https://example.com/alice/tag:travel/feed/'

      expect(writefreely.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag at the root of a single-user instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'travel',
      }
      const expected = 'https://example.com/tag:travel/feed/'

      expect(writefreely.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the reader feed of an instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/read/feed/'

      expect(writefreely.getFeedUrl('reader', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a tag of a blog with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        blog: 'alice',
        tag: 'travel',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/alice/tag:travel/feed/',
        hint: { key: 'writefreely:tag' },
      }

      expect(writefreely.getFeedEntry('tag', { values: value })).toEqual(expected)
    })

    it('should return the feed of the one blog at the root with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/',
        hint: { key: 'writefreely:blog' },
      }

      expect(writefreely.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed of a blog at the origin of a page', () => {
      const value = 'https://example.com/alice/my-post'
      const params = { blog: 'alice' }
      const expected = 'https://example.com/alice/feed/'
      const pageFeeds = writefreely.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the feed of the one blog at the origin of a page', () => {
      const value = 'https://example.com/my-post'
      const expected = 'https://example.com/feed/'
      const pageFeeds = writefreely.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of a tag at the origin of a page', () => {
      const value = 'https://example.com/alice/tag:travel'
      const params = {
        blog: 'alice',
        tag: 'travel',
      }
      const expected = 'https://example.com/alice/tag:travel/feed/'
      const pageFeeds = writefreely.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/read'
      const expected = 'http://example.org/read/feed/'
      const pageFeeds = writefreely.forSite(value)

      expect(pageFeeds?.getFeedUrl('reader')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a blog feed over http', () => {
      const value = 'http://example.com/alice/feed/'

      expect(writefreely.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
