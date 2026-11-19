import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { lobsters } from './lobsters.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://lobste.rs/t/kotlin.rss', { key: 'lobsters:tag' }],
  ['https://lobste.rs/t/programming,security.rss', { key: 'lobsters:tag' }],
  ['http://lobste.rs/t/openbsd.rss', { key: 'lobsters:tag' }],
  ['https://lobste.rs/T/kotlin.rss', { key: 'lobsters:tag' }],
  ['https://www.lobste.rs/t/kotlin.rss', { key: 'lobsters:tag' }],
  ['https://lobste.rs/domains/example.com.rss', { key: 'lobsters:domain' }],
  ['https://lobste.rs/~alice/stories.rss', { key: 'lobsters:user-stories' }],
  ['https://lobste.rs/rss', { key: 'lobsters:stories' }],
  ['https://lobste.rs/rss?token=abc123', { key: 'lobsters:private' }],
  ['http://www.lobste.rs/rss?token=abc123', { key: 'lobsters:private' }],
  ['https://lobste.rs/top/1w.rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top/1w/rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top/rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top.rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/newest.rss', { key: 'lobsters:newest' }],
  ['https://lobste.rs/comments.rss', { key: 'lobsters:comments' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://lobste.rs/top/1w/rss', 'https://lobste.rs/top/1w.rss'],
  ['https://lobste.rs/top/3m/rss', 'https://lobste.rs/top/3m.rss'],
  ['http://lobste.rs/t/openbsd.rss', 'https://lobste.rs/t/openbsd.rss'],
  ['https://www.lobste.rs/t/kotlin.rss', 'https://lobste.rs/t/kotlin.rss'],
  ['http://www.lobste.rs/rss?token=abc123', 'https://lobste.rs/rss?token=abc123'],
]

describe('lobsters', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(lobsters.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the front page', () => {
      const value = 'https://lobste.rs/'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://lobste.rs/t/kotlin'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://lobste.rs/~alice'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a top page', () => {
      const value = 'https://lobste.rs/top/1w'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the newest page', () => {
      const value = 'https://lobste.rs/newest'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a story page', () => {
      const value = 'https://lobste.rs/s/abc123/some_story'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed path on another host', () => {
      const value = 'https://example.com/t/kotlin.rss'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a tag', () => {
      const value = { tags: 'kotlin' }
      const expected = 'https://lobste.rs/t/kotlin.rss'

      expect(lobsters.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should build the feed of several tags', () => {
      const value = { tags: 'programming,security' }
      const expected = 'https://lobste.rs/t/programming,security.rss'

      expect(lobsters.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should build the feed of a domain', () => {
      const value = { domain: 'example.com' }
      const expected = 'https://lobste.rs/domains/example.com.rss'

      expect(lobsters.feeds.getFeedUrl('domain', value)).toBe(expected)
    })

    it('should build the stories feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://lobste.rs/~alice/stories.rss'

      expect(lobsters.feeds.getFeedUrl('user-stories', value)).toBe(expected)
    })

    it('should build the stories feed', () => {
      const expected = 'https://lobste.rs/rss'

      expect(lobsters.feeds.getFeedUrl('stories')).toBe(expected)
    })

    it('should build the top feed of a period', () => {
      const value = { period: '1w' }
      const expected = 'https://lobste.rs/top/1w.rss'

      expect(lobsters.feeds.getFeedUrl('top', value)).toBe(expected)
    })

    it('should build the newest feed', () => {
      const expected = 'https://lobste.rs/newest.rss'

      expect(lobsters.feeds.getFeedUrl('newest')).toBe(expected)
    })

    it('should build the comments feed', () => {
      const expected = 'https://lobste.rs/comments.rss'

      expect(lobsters.feeds.getFeedUrl('comments')).toBe(expected)
    })

    it('should return undefined for the tag feed without tags', () => {
      const value = {}

      expect(lobsters.feeds.getFeedUrl('tag', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [lobsters])).toBe(expected)
    })

    it('should return undefined for a top feed already on its main URL', () => {
      const value = 'https://lobste.rs/top/1w.rss'

      expect(getMainFeedUrl(value, [lobsters])).toBeUndefined()
    })

    it('should return undefined for the top feed without a period', () => {
      const value = 'https://lobste.rs/top/rss'

      expect(getMainFeedUrl(value, [lobsters])).toBeUndefined()
    })

    it('should return undefined for the top feed without a period in its .rss spelling', () => {
      const value = 'https://lobste.rs/top.rss'

      expect(getMainFeedUrl(value, [lobsters])).toBeUndefined()
    })

    it('should return undefined for the stories feed already on its main URL', () => {
      const value = 'https://lobste.rs/rss'

      expect(getMainFeedUrl(value, [lobsters])).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://lobste.rs/t/kotlin'

      expect(getMainFeedUrl(value, [lobsters])).toBeUndefined()
    })
  })
})
