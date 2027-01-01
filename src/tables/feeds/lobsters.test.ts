import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { lobsters } from './lobsters.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://lobste.rs/t/kotlin.rss', { key: 'lobsters:tag' }],
  ['https://lobste.rs/t/programming,security.rss', { key: 'lobsters:tag' }],
  ['http://lobste.rs/t/openbsd.rss', { key: 'lobsters:tag' }],
  ['https://lobste.rs/categories/compsci.rss', { key: 'lobsters:category' }],
  ['https://lobste.rs/domains/example.com.rss', { key: 'lobsters:domain' }],
  ['https://lobste.rs/origins/github.com%2Falice.rss', { key: 'lobsters:origin' }],
  ['https://lobste.rs/~alice/stories.rss', { key: 'lobsters:user-stories' }],
  ['https://lobste.rs/rss', { key: 'lobsters:stories' }],
  ['https://lobste.rs/rss?token=abc123', { key: 'lobsters:stories' }],
  ['https://lobste.rs/top/1w.rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top/1w/rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top/rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top.rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/newest.rss', { key: 'lobsters:newest' }],
  ['https://lobste.rs/comments.rss', { key: 'lobsters:comments' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.lobste.rs/t/kotlin.rss', { key: 'lobsters:tag' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://lobste.rs/top/1w/rss', 'https://lobste.rs/top/1w.rss'],
  ['https://lobste.rs/top/3m/rss', 'https://lobste.rs/top/3m.rss'],
  ['http://lobste.rs/t/openbsd.rss', 'http://lobste.rs/t/openbsd.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.lobste.rs/t/kotlin.rss', 'https://lobste.rs/t/kotlin.rss'],
]

describe('lobsters', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(lobsters, [value, expected], false)
    })

    it('should return undefined for the front page', () => {
      const value = 'https://lobste.rs/'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://lobste.rs/t/kotlin'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://lobste.rs/~alice'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a top page', () => {
      const value = 'https://lobste.rs/top/1w'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the newest page', () => {
      const value = 'https://lobste.rs/newest'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a story page', () => {
      const value = 'https://lobste.rs/s/abc123/some_story'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed path on another host', () => {
      const value = 'https://example.com/t/kotlin.rss'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed with its route in another letter case', () => {
      const value = 'https://lobste.rs/T/kotlin.rss'

      expect(lobsters.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(lobsters, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a tag', () => {
      const value = { tags: 'kotlin' }
      const expected = 'https://lobste.rs/t/kotlin.rss'

      expect(lobsters.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of several tags', () => {
      const value = { tags: 'programming,security' }
      const expected = 'https://lobste.rs/t/programming,security.rss'

      expect(lobsters.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'compsci' }
      const expected = 'https://lobste.rs/categories/compsci.rss'

      expect(lobsters.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the feed of a domain', () => {
      const value = { domain: 'example.com' }
      const expected = 'https://lobste.rs/domains/example.com.rss'

      expect(lobsters.getFeedUrl('domain', { values: value })).toBe(expected)
    })

    it('should build the feed of an origin with its slash encoded', () => {
      const value = { origin: 'github.com/alice' }
      const expected = 'https://lobste.rs/origins/github.com%2Falice.rss'

      expect(lobsters.getFeedUrl('origin', { values: value })).toBe(expected)
    })

    it('should build the stories feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://lobste.rs/~alice/stories.rss'

      expect(lobsters.getFeedUrl('user-stories', { values: value })).toBe(expected)
    })

    it('should build the stories feed', () => {
      const expected = 'https://lobste.rs/rss'

      expect(lobsters.getFeedUrl('stories')).toBe(expected)
    })

    it('should build the top feed of a period', () => {
      const value = { period: '1d' }
      const expected = 'https://lobste.rs/top/1d.rss'

      expect(lobsters.getFeedUrl('top', { values: value })).toBe(expected)
    })

    it('should build the one-week top feed for a top page without a period', () => {
      const value = {}
      const expected = 'https://lobste.rs/top/1w.rss'

      expect(lobsters.getFeedUrl('top', { values: value, variant: 'default-period' })).toBe(
        expected,
      )
    })

    it('should build the newest feed', () => {
      const expected = 'https://lobste.rs/newest.rss'

      expect(lobsters.getFeedUrl('newest')).toBe(expected)
    })

    it('should build the comments feed', () => {
      const expected = 'https://lobste.rs/comments.rss'

      expect(lobsters.getFeedUrl('comments')).toBe(expected)
    })

    it('should build the feed of a tag on the host of another site', () => {
      const value = 'https://www.example.com/t/kotlin'
      const pageFeeds = lobsters.forSite(value)
      const expected = 'https://www.example.com/t/kotlin.rss'

      expect(pageFeeds?.getFeedUrl('tag', { values: { tags: 'kotlin' } })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(lobsters, [value, expected], false)
    })

    it('should write the one-week top feed for the top feed without a period', () => {
      const value = 'https://lobste.rs/top/rss'
      const expected = 'https://lobste.rs/top/1w.rss'

      expect(lobsters.getMainFeedUrl(value)).toBe(expected)
    })

    it('should write the one-week top feed for the top feed without a period in its .rss spelling', () => {
      const value = 'https://lobste.rs/top.rss'
      const expected = 'https://lobste.rs/top/1w.rss'

      expect(lobsters.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://lobste.rs/t/kotlin'

      expect(lobsters.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed on another host', () => {
      const value = 'https://example.com/t/kotlin.rss'

      expect(lobsters.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(lobsters, [value, expected], true)
      })
    })
  })
})
