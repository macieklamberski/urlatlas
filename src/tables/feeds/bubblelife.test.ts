import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { bubblelife } from './bubblelife.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bubblelife.com/rss?c=12345', { key: 'bubblelife:library' }],
  ['https://example.bubblelife.com/rss?c=12345,nofriends', { key: 'bubblelife:news-alerts' }],
  ['https://example.bubblelife.com/rss?c=12345&t=67890', { key: 'bubblelife:topic' }],
]

describe('bubblelife', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bubblelife, [value, expected], false)
    })

    it('should return the library hint for a feed on a tenant with underscores', () => {
      const value = 'https://alice_bob.bubblelife.com/rss?c=1234567'
      const expected: FeedHint = { key: 'bubblelife:library' }

      expect(bubblelife.getFeedHint(value)).toEqual(expected)
    })

    it('should return the library hint for a feed over http', () => {
      const value = 'http://alice.bubblelife.com/rss?c=12345'
      const expected: FeedHint = { key: 'bubblelife:library' }

      expect(bubblelife.getFeedHint(value)).toEqual(expected)
    })

    it('should return the library hint for a feed with an uppercase feed path', () => {
      const value = 'https://example.bubblelife.com/RSS?C=35660940'
      const expected: FeedHint = { key: 'bubblelife:library' }

      expect(bubblelife.getFeedHint(value)).toEqual(expected)
    })

    it('should return the topic hint for a topic feed with the parameters reordered', () => {
      const value = 'http://example.bubblelife.com/rss?t=67890&c=12345'
      const expected: FeedHint = { key: 'bubblelife:topic' }

      expect(bubblelife.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an id with another suffix', () => {
      const value = 'https://example.bubblelife.com/rss?c=12345,friends'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of a library id', () => {
      const value = 'https://example.bubblelife.com/rss?c=news'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic feed under a word in place of a library id', () => {
      const value = 'https://example.bubblelife.com/rss?c=news&t=67890'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news alert feed under a word in place of an id', () => {
      const value = 'https://example.bubblelife.com/rss?c=news,nofriends'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without an id', () => {
      const value = 'https://example.bubblelife.com/rss'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community page', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://bubblelife.com/rss?c=12345'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.bubblelife.com/rss?c=12345'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/rss?c=12345'

      expect(bubblelife.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a community from its first library id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = { id: '12345' }
      const expected = 'https://example.bubblelife.com/rss?c=12345'
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the library feed from its id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter/library/12345'
      const params = { id: '12345' }
      const expected = 'https://example.bubblelife.com/rss?c=12345'
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedUrl('library', { values: params })).toBe(expected)
    })

    it('should build the news alert feed with the nofriends suffix', () => {
      const value = 'https://example.bubblelife.com/community/example_news/type/rssinfo'
      const params = { id: '12345' }
      const expected = 'https://example.bubblelife.com/rss?c=12345,nofriends'
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedUrl('news-alerts', { values: params })).toBe(expected)
    })

    it('should build the topic feed from a library id and a topic id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = {
        id: '12345',
        topic: '67890',
      }
      const expected = 'https://example.bubblelife.com/rss?c=12345&t=67890'
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http community page', () => {
      const value = 'http://example.bubblelife.com/community/superplotter'
      const params = { id: '12345' }
      const expected = 'http://example.bubblelife.com/rss?c=12345'
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should return undefined for a word in place of a library id', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = { id: 'news' }
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedUrl('library', { values: params })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed under the posts hint', () => {
      const value = 'https://example.bubblelife.com/community/superplotter'
      const params = { id: '12345' }
      const expected: FeedEntry = {
        uri: 'https://example.bubblelife.com/rss?c=12345',
        hint: { key: 'bubblelife:posts' },
      }
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { values: params })).toEqual(expected)
    })

    it('should return the same feed under the library hint', () => {
      const value = 'https://example.bubblelife.com/community/superplotter/library/12345'
      const params = { id: '12345' }
      const expected: FeedEntry = {
        uri: 'https://example.bubblelife.com/rss?c=12345',
        hint: { key: 'bubblelife:library' },
      }
      const pageFeeds = bubblelife.forSite(value)

      expect(pageFeeds?.getFeedEntry('library', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a topic feed with its parameters sorted by name', () => {
      const value = 'http://example.bubblelife.com/rss?t=67890&c=12345'
      const expected = 'http://example.bubblelife.com/rss?c=12345&t=67890'

      expect(bubblelife.getMainFeedUrl(value)).toBe(expected)
    })

    it('should write an uppercase feed path in lowercase', () => {
      const value = 'https://example.bubblelife.com/RSS?C=35660940'
      const expected = 'https://example.bubblelife.com/rss?c=35660940'

      expect(bubblelife.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a library feed over https', () => {
      const value = 'https://example.bubblelife.com/rss?c=12345'

      expect(bubblelife.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a library feed over http', () => {
      const value = 'http://example.bubblelife.com/rss?c=12345'

      expect(bubblelife.getMainFeedUrl(value)).toBe(value)
    })
  })
})
