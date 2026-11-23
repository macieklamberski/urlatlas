import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { arena } from './arena.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.are.na/alice/feed/rss', { key: 'arena:profile' }],
  ['https://are.na/alice/feed/rss', { key: 'arena:profile' }],
  ['http://are.na/jane-artist/feed/rss/', { key: 'arena:profile' }],
  ['https://www.are.na/carol/typefaces-x1y2z3a4b5/feed/rss', { key: 'arena:channel' }],
  ['http://www.are.na/bob/reading-notes/feed/rss/', { key: 'arena:channel' }],
  ['https://are.na/jane-artist/reading-list/feed/rss/', { key: 'arena:channel' }],
  ['https://www.are.na/editorial/feed/rss', { key: 'arena:editorial' }],
  ['https://www.are.na/Editorial/Feed/RSS', { key: 'arena:editorial' }],
  ['http://are.na/editorial/feed/rss/', { key: 'arena:editorial' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://are.na/alice/feed/rss', 'https://www.are.na/alice/feed/rss'],
  ['http://www.are.na/alice/feed/rss', 'https://www.are.na/alice/feed/rss'],
]

const feedLeftAloneUrls = [
  'https://www.are.na/alice/feed/rss',
  'https://www.are.na/carol/typefaces-x1y2z3a4b5/feed/rss',
  'https://www.are.na/editorial/feed/rss',
  'http://are.na/jane-artist/feed/rss/',
  'https://www.are.na/alice',
  'https://example.com/alice/feed/rss',
]

const pageCases: Array<PageCase> = [
  ['https://www.are.na/alice-smith', 'profile', { username: 'alice-smith' }],
  ['https://are.na/alice-smith', 'profile', { username: 'alice-smith' }],
  [
    'https://www.are.na/bob-jones/followers',
    'profile',
    { username: 'bob-jones', tail: ['followers'] },
  ],
  [
    'https://www.are.na/bob-jones/Following',
    'profile',
    { username: 'bob-jones', tail: ['Following'] },
  ],
  [
    'https://www.are.na/bob-jones/channels',
    'profile',
    { username: 'bob-jones', tail: ['channels'] },
  ],
  ['https://www.are.na/bob-jones/blocks', 'profile', { username: 'bob-jones', tail: ['blocks'] }],
  ['https://www.are.na/bob-jones/table', 'profile', { username: 'bob-jones', tail: ['table'] }],
  [
    'https://www.are.na/bob-jones/feed/rss',
    'profile',
    { username: 'bob-jones', tail: ['feed', 'rss'] },
  ],
  [
    'https://www.are.na/bob-jones/Feed/rss',
    'profile',
    { username: 'bob-jones', tail: ['Feed', 'rss'] },
  ],
  [
    'https://www.are.na/bob-jones/good-sign-offs',
    'channel',
    { username: 'bob-jones', channel: 'good-sign-offs' },
  ],
  [
    'https://www.are.na/bob-jones/good-sign-offs/table',
    'channel',
    { username: 'bob-jones', channel: 'good-sign-offs', tail: ['table'] },
  ],
  ['https://www.are.na/editorial', 'editorial', {}],
  ['https://www.are.na/Editorial/learning-to-float', 'editorial', { tail: ['learning-to-float'] }],
]

const refusedPageValues: Array<string> = [
  'https://www.are.na',
  'https://www.are.na/',
  'https://example.com/alice-smith',
  'not-a-url',
]

describe('arena', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(arena.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://www.are.na/alice'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.are.na/bob/reading-notes'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an editorial article', () => {
      const value = 'https://www.are.na/editorial/learning-to-float'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile feed path without /rss', () => {
      const value = 'https://www.are.na/alice/feed'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile feed path that ends in another format', () => {
      const value = 'https://www.are.na/alice/feed/atom'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with no profile above it', () => {
      const value = 'https://www.are.na/feed/rss'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/feed/rss'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a profile view', () => {
      const value = 'https://www.are.na/alice/followers/feed/rss'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under the feed of a profile', () => {
      const value = 'https://www.are.na/alice/feed/feed/rss'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under an editorial article', () => {
      const value = 'https://www.are.na/editorial/learning-to-float/feed/rss'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the editorial feed', () => {
      const expected = 'https://www.are.na/editorial/feed/rss'

      expect(arena.feeds.getFeedUrl('editorial')).toBe(expected)
    })

    it('should build the feed of a profile', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.are.na/alice/feed/rss'

      expect(arena.feeds.getFeedUrl('profile', value)).toBe(expected)
    })

    it('should build the feed of a channel', () => {
      const value = {
        username: 'bob',
        channel: 'reading-notes',
      }
      const expected = 'https://www.are.na/bob/reading-notes/feed/rss'

      expect(arena.feeds.getFeedUrl('channel', value)).toBe(expected)
    })

    it('should return undefined for the channel feed without a channel', () => {
      const value = { username: 'bob' }

      expect(arena.feeds.getFeedUrl('channel', value)).toBeUndefined()
    })

    it('should return undefined for the profile feed without a username', () => {
      const value = {}

      expect(arena.feeds.getFeedUrl('profile', value)).toBeUndefined()
    })

    it('should return undefined for the channel feed of a profile view', () => {
      const value = {
        username: 'bob',
        channel: 'followers',
      }

      expect(arena.feeds.getFeedUrl('channel', value)).toBeUndefined()
    })

    it('should return undefined for the profile feed of the editorial route', () => {
      const value = { username: 'editorial' }

      expect(arena.feeds.getFeedUrl('profile', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [arena])).toBe(expected)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [arena])).toBeUndefined()
    })

    it('should return undefined for a feed path under a profile view', () => {
      const value = 'https://are.na/alice/followers/feed/rss'

      expect(getMainFeedUrl(value, [arena])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = arena.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(arena.pages.read(value)).toBeUndefined()
    })
  })
})
