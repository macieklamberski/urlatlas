import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ghost } from './ghost.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://alice.ghost.io/rss/', { key: 'ghost:blog' }],
  ['https://alice.ghost.io/rss', { key: 'ghost:blog' }],
  ['http://alice.ghost.io/rss/', { key: 'ghost:blog' }],
  ['https://alice.ghost.io/tag/getting-started/rss/', { key: 'ghost:tag' }],
  ['https://alice.ghost.io/tag/getting-started/rss', { key: 'ghost:tag' }],
  ['https://alice.ghost.io/author/jane/rss/', { key: 'ghost:author' }],
  ['https://alice.ghost.io/archive/rss/', { key: 'ghost:collection' }],
  ['http://alice.ghost.io/archive/rss', { key: 'ghost:collection' }],
  ['https://alice.ghost.io/0123456789abcdef0123456789abcd/rss/', { key: 'ghost:private' }],
  ['https://alice.ghost.io/0123456789abcdef0123456789abcd/rss', { key: 'ghost:private' }],
  ['http://alice.ghost.io/0123456789abcdef0123456789abcd/rss/', { key: 'ghost:private' }],
  ['https://alice.ghost.io/0123456789ABCDEF0123456789ABCD/rss/', { key: 'ghost:private' }],
]

const leftAloneUrls = [
  'https://alice.ghost.io/rss/',
  'http://alice.ghost.io/rss/',
  'https://alice.ghost.io/tag/getting-started/rss/',
  'https://alice.ghost.io/author/jane/rss/',
  'https://alice.ghost.io/archive/rss/',
  'https://alice.ghost.io/0123456789abcdef0123456789abcd/rss/',
  'https://alice.ghost.io/some-post/',
  'https://example.com/rss/',
]

describe('ghost', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(ghost.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the collection hint for a name of 29 hex characters', () => {
      const value = 'https://alice.ghost.io/0123456789abcdef0123456789abc/rss/'
      const expected: FeedHint = { key: 'ghost:collection' }

      expect(ghost.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the collection hint for a name of 31 hex characters', () => {
      const value = 'https://alice.ghost.io/0123456789abcdef0123456789abcde/rss/'
      const expected: FeedHint = { key: 'ghost:collection' }

      expect(ghost.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the collection hint for a name of 30 characters that is not hex', () => {
      const value = 'https://alice.ghost.io/g123456789abcdef0123456789abcd/rss/'
      const expected: FeedHint = { key: 'ghost:collection' }

      expect(ghost.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the tag hint for a tag named as a private token is', () => {
      const value = 'https://alice.ghost.io/tag/0123456789abcdef0123456789abcd/rss/'
      const expected: FeedHint = { key: 'ghost:tag' }

      expect(ghost.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a private site feed on another host', () => {
      const value = 'https://example.com/0123456789abcdef0123456789abcd/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a private site feed on a nested subdomain', () => {
      const value = 'https://blog.example.ghost.io/0123456789abcdef0123456789abcd/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a private site feed path on www', () => {
      const value = 'https://www.ghost.io/0123456789abcdef0123456789abcd/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://alice.ghost.io/tag/getting-started/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.ghost.io/some-post/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site home', () => {
      const value = 'https://alice.ghost.io/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed two segments below a collection', () => {
      const value = 'https://alice.ghost.io/archive/page/2/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.ghost.io/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www', () => {
      const value = 'https://www.ghost.io/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://ghost.io/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/rss/'

      expect(ghost.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of the site a tag page is on', () => {
      const value = 'https://alice.ghost.io/tag/getting-started/'
      const expected = 'https://alice.ghost.io/rss/'
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://alice.ghost.io/tag/getting-started/'
      const params = { tag: 'getting-started' }
      const expected = 'https://alice.ghost.io/tag/getting-started/rss/'
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = 'https://alice.ghost.io/'
      const params = { tag: 'getting started' }
      const expected = 'https://alice.ghost.io/tag/getting%20started/rss/'
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should build the feed of an author', () => {
      const value = 'https://alice.ghost.io/author/jane/'
      const params = { author: 'jane' }
      const expected = 'https://alice.ghost.io/author/jane/rss/'
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('author', params)).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = 'https://alice.ghost.io/'
      const params = { collection: 'archive' }
      const expected = 'https://alice.ghost.io/archive/rss/'
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('collection', params)).toBe(expected)
    })

    it('should build the private feed of a token', () => {
      const value = 'https://alice.ghost.io/'
      const params = { token: '0123456789abcdef0123456789abcd' }
      const expected = 'https://alice.ghost.io/0123456789abcdef0123456789abcd/rss/'
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('private', params)).toBe(expected)
    })

    it('should return undefined for the private feed of a collection name', () => {
      const value = 'https://alice.ghost.io/'
      const params = { token: 'archive' }
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('private', params)).toBeUndefined()
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://alice.ghost.io/'
      const expected = 'http://alice.ghost.io/rss/'
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.ghost.io/'
      const params = {}
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBeUndefined()
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(ghost.feeds.getFeedUrl('blog')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed of a site with its hint', () => {
      const value = 'https://alice.ghost.io/'
      const expected: FeedEntry = {
        uri: 'https://alice.ghost.io/rss/',
        hint: { key: 'ghost:blog' },
      }
      const pageFeeds = ghost.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('blog')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [ghost])).toBeUndefined()
    })
  })
})
