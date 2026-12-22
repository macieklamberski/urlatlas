import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { lobsters } from './lobsters.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://lobste.rs/t/kotlin.rss', { key: 'lobsters:tag' }],
  ['https://lobste.rs/t/programming,security.rss', { key: 'lobsters:tag' }],
  ['http://lobste.rs/t/openbsd.rss', { key: 'lobsters:tag' }],
  ['https://lobste.rs/domains/example.com.rss', { key: 'lobsters:domain' }],
  ['https://lobste.rs/~alice/stories.rss', { key: 'lobsters:user-stories' }],
  ['https://lobste.rs/rss', { key: 'lobsters:stories' }],
  ['https://lobste.rs/rss?token=abc123', { key: 'lobsters:private' }],
  ['https://lobste.rs/top/1w.rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top/1w/rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top/rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/top.rss', { key: 'lobsters:top' }],
  ['https://lobste.rs/newest.rss', { key: 'lobsters:newest' }],
  ['https://lobste.rs/comments.rss', { key: 'lobsters:comments' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.lobste.rs/t/kotlin.rss', { key: 'lobsters:tag' }],
  ['http://www.lobste.rs/rss?token=abc123', { key: 'lobsters:private' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://lobste.rs/top/1w/rss', 'https://lobste.rs/top/1w.rss'],
  ['https://lobste.rs/top/3m/rss', 'https://lobste.rs/top/3m.rss'],
  ['http://lobste.rs/t/openbsd.rss', 'http://lobste.rs/t/openbsd.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.lobste.rs/t/kotlin.rss', 'https://lobste.rs/t/kotlin.rss'],
  ['http://www.lobste.rs/rss?token=abc123', 'http://lobste.rs/rss?token=abc123'],
]

const pageCases: Array<PageCase> = [
  [
    'https://lobste.rs/t/programming',
    'tag',
    { host: 'lobste.rs', tags: 'programming', scheme: 'https' },
  ],
  [
    'https://lobste.rs/t/programming,security',
    'tag',
    { host: 'lobste.rs', tags: 'programming,security', scheme: 'https' },
  ],
  [
    'https://lobste.rs/domains/example.com',
    'domain',
    { host: 'lobste.rs', domain: 'example.com', scheme: 'https' },
  ],
  ['https://lobste.rs/~alice', 'user', { host: 'lobste.rs', username: 'alice', scheme: 'https' }],
  ['https://lobste.rs/~bob/', 'user', { host: 'lobste.rs', username: 'bob', scheme: 'https' }],
  [
    'https://lobste.rs/~bob/stories',
    'user',
    { host: 'lobste.rs', username: 'bob', scheme: 'https' },
  ],
  ['https://lobste.rs/~Bob', 'user', { host: 'lobste.rs', username: 'Bob', scheme: 'https' }],
  ['https://lobste.rs/top/1d', 'top', { host: 'lobste.rs', period: '1d', scheme: 'https' }],
  ['https://lobste.rs/top', 'top', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/top/2y', 'top', { host: 'lobste.rs', period: '2y', scheme: 'https' }],
  ['https://lobste.rs/~@invalid', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/t/a', 'tag', { host: 'lobste.rs', tags: 'a', scheme: 'https' }],
  ['https://lobste.rs/t/rust.lang', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/~a', 'user', { host: 'lobste.rs', username: 'a', scheme: 'https' }],
  ['https://lobste.rs/~alice.old', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/newest', 'newest', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/comments', 'comments', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/s/abc123/some_story', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/~bob', 'user', { host: 'lobste.rs', username: 'bob', scheme: 'https' }],
  ['https://lobste.rs/top/3d', 'top', { host: 'lobste.rs', period: '3d', scheme: 'https' }],
  ['https://lobste.rs/top/3d.rss', 'top', { host: 'lobste.rs', period: '3d', scheme: 'https' }],
  ['https://lobste.rs/top/1w', 'top', { host: 'lobste.rs', period: '1w', scheme: 'https' }],
  ['https://lobste.rs/top/1w.rss', 'top', { host: 'lobste.rs', period: '1w', scheme: 'https' }],
  ['https://lobste.rs/top/1m', 'top', { host: 'lobste.rs', period: '1m', scheme: 'https' }],
  ['https://lobste.rs/top/1m.rss', 'top', { host: 'lobste.rs', period: '1m', scheme: 'https' }],
  ['https://lobste.rs/top/1y', 'top', { host: 'lobste.rs', period: '1y', scheme: 'https' }],
  ['https://lobste.rs/top/1y.rss', 'top', { host: 'lobste.rs', period: '1y', scheme: 'https' }],
  [
    'https://lobste.rs/t/programming.rss',
    'tag',
    { tags: 'programming', scheme: 'https', host: 'lobste.rs' },
  ],
  [
    'https://lobste.rs/t/programming,security.rss',
    'tag',
    { tags: 'programming,security', scheme: 'https', host: 'lobste.rs' },
  ],
  [
    'https://lobste.rs/domains/example.com.rss',
    'domain',
    { domain: 'example.com', scheme: 'https', host: 'lobste.rs' },
  ],
  [
    'https://lobste.rs/~alice/stories.rss',
    'user',
    { username: 'alice', scheme: 'https', host: 'lobste.rs' },
  ],
  ['https://lobste.rs/top/3d/rss', 'top', { period: '3d', scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/top/rss', 'top', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/top.rss', 'top', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/newest.rss', 'newest', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/comments.rss', 'comments', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/rss', 'home', { scheme: 'https', host: 'lobste.rs' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://lobste.rs/T/programming',
    'tag',
    { host: 'lobste.rs', tags: 'programming', scheme: 'https' },
  ],
  [
    'https://lobste.rs/Domains/example.com',
    'domain',
    { host: 'lobste.rs', domain: 'example.com', scheme: 'https' },
  ],
  ['https://lobste.rs/newest/', 'newest', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/Newest', 'newest', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/comments/', 'comments', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/Comments', 'comments', { host: 'lobste.rs', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/~user',
  'https://example.com/lobsters',
  'https://example.com/',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://lobste.rs/top/1y.rss', 'https://lobste.rs/top/1y'],
  ['https://lobste.rs/top/1y/rss', 'https://lobste.rs/top/1y'],
  ['https://lobste.rs/top.rss', 'https://lobste.rs/top'],
  ['https://lobste.rs/top/rss', 'https://lobste.rs/top'],
  ['https://lobste.rs/comments.rss?token=abc123', 'https://lobste.rs/comments'],
  ['https://lobste.rs/t/web.rss?token=abc123', 'https://lobste.rs/t/web'],
]

describe('lobsters', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(lobsters, [value, expected], false)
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

    it('should return undefined for a tag feed with its route in another letter case', () => {
      const value = 'https://lobste.rs/T/kotlin.rss'

      expect(lobsters.feeds.getFeedHint(value)).toBeUndefined()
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

      expect(lobsters.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of several tags', () => {
      const value = { tags: 'programming,security' }
      const expected = 'https://lobste.rs/t/programming,security.rss'

      expect(lobsters.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a domain', () => {
      const value = { domain: 'example.com' }
      const expected = 'https://lobste.rs/domains/example.com.rss'

      expect(lobsters.feeds.getFeedUrl('domain', { values: value })).toBe(expected)
    })

    it('should build the stories feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://lobste.rs/~alice/stories.rss'

      expect(lobsters.feeds.getFeedUrl('user-stories', { values: value })).toBe(expected)
    })

    it('should build the stories feed', () => {
      const expected = 'https://lobste.rs/rss'

      expect(lobsters.feeds.getFeedUrl('stories')).toBe(expected)
    })

    it('should build the top feed of a period', () => {
      const value = { period: '1d' }
      const expected = 'https://lobste.rs/top/1d.rss'

      expect(lobsters.feeds.getFeedUrl('top', { values: value })).toBe(expected)
    })

    it('should build the one-week top feed for a top page without a period', () => {
      const value = {}
      const expected = 'https://lobste.rs/top/1w.rss'

      expect(lobsters.feeds.getFeedUrl('top', { values: value, variant: 'default-period' })).toBe(
        expected,
      )
    })

    it('should build the newest feed', () => {
      const expected = 'https://lobste.rs/newest.rss'

      expect(lobsters.feeds.getFeedUrl('newest')).toBe(expected)
    })

    it('should build the comments feed', () => {
      const expected = 'https://lobste.rs/comments.rss'

      expect(lobsters.feeds.getFeedUrl('comments')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(lobsters, [value, expected], false)
    })

    it('should write the one-week top feed for the top feed without a period', () => {
      const value = 'https://lobste.rs/top/rss'
      const expected = 'https://lobste.rs/top/1w.rss'

      expect(getMainFeedUrl(value, [lobsters])).toBe(expected)
    })

    it('should write the one-week top feed for the top feed without a period in its .rss spelling', () => {
      const value = 'https://lobste.rs/top.rss'
      const expected = 'https://lobste.rs/top/1w.rss'

      expect(getMainFeedUrl(value, [lobsters])).toBe(expected)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://lobste.rs/t/kotlin'

      expect(getMainFeedUrl(value, [lobsters])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(lobsters, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(lobsters.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(lobsters.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(lobsters.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://lobste.rs/T/programming'
      const page = lobsters.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(lobsters.pages, [value, key, params], true)
      })
    })
  })
})
