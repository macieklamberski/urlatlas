import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { listed } from './listed.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://listed.to/@alice/feed.rss', { key: 'listed:blog' }],
  ['http://listed.to/@alice/feed.rss', { key: 'listed:blog' }],
  ['https://www.listed.to/@alice/feed.rss', { key: 'listed:blog' }],
  ['https://listed.to/@alice/feed.rss/', { key: 'listed:blog' }],
  ['https://listed.to/@alice/feed', { key: 'listed:blog' }],
  ['https://listed.to/@alice/feed/', { key: 'listed:blog' }],
  ['https://listed.to/authors/12345/feed', { key: 'listed:blog' }],
  ['https://www.listed.to/authors/12345/feed', { key: 'listed:blog' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://listed.to/@alice/feed', 'https://listed.to/@alice/feed.rss'],
  ['http://listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed.rss'],
  ['https://www.listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed.rss'],
]

describe('listed', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(listed.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://listed.to/@alice'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://listed.to/@alice/12345/hello-world'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ prefix', () => {
      const value = 'https://listed.to/alice/feed.rss'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an author path without the feed segment', () => {
      const value = 'https://listed.to/authors/12345'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/@alice/feed.rss'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://listed.to/@alice/feed.rss'

      expect(listed.feeds.getFeedUrl('blog', value)).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = { username: 'alice example' }
      const expected = 'https://listed.to/@alice%20example/feed.rss'

      expect(listed.feeds.getFeedUrl('blog', value)).toBe(expected)
    })

    it('should return undefined for the blog feed without a username', () => {
      const value = {}

      expect(listed.feeds.getFeedUrl('blog', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://listed.to/@alice/feed.rss',
        hint: { key: 'listed:blog' },
      }

      expect(listed.feeds.getFeedEntry('blog', value)).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the blog feed under feed.rss and under feed', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: ['https://listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed'],
        hint: { key: 'listed:blog' },
      }

      expect(listed.feeds.getFeedSpellings('blog', value)).toEqual(expected)
    })

    it('should add the author feed when the author id is known', () => {
      const value = {
        username: 'alice',
        id: '12345',
      }
      const expected: FeedEntry = {
        uri: [
          'https://listed.to/@alice/feed.rss',
          'https://listed.to/@alice/feed',
          'https://listed.to/authors/12345/feed',
        ],
        hint: { key: 'listed:blog' },
      }

      expect(listed.feeds.getFeedSpellings('blog', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [listed])).toBe(expected)
    })

    it('should return undefined for a blog feed already on its main URL', () => {
      const value = 'https://listed.to/@alice/feed.rss'

      expect(getMainFeedUrl(value, [listed])).toBeUndefined()
    })

    it('should return undefined for an author feed, which names no username', () => {
      const value = 'https://listed.to/authors/12345/feed'

      expect(getMainFeedUrl(value, [listed])).toBeUndefined()
    })

    it('should return undefined for a blog feed with a trailing slash', () => {
      const value = 'https://listed.to/@alice/feed/'

      expect(getMainFeedUrl(value, [listed])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/@alice/feed'

      expect(getMainFeedUrl(value, [listed])).toBeUndefined()
    })
  })
})
