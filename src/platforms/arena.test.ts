import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { arena } from './arena.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.are.na/alice/feed/rss', { key: 'arena:profile' }],
  ['https://www.are.na/carol/typefaces-x1y2z3a4b5/feed/rss', { key: 'arena:channel' }],
  ['https://www.are.na/editorial/feed/rss', { key: 'arena:editorial' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://are.na/alice/feed/rss', { key: 'arena:profile' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.are.na/alice/feed/rss', 'https://www.are.na/alice/feed/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://are.na/alice/feed/rss', 'https://www.are.na/alice/feed/rss'],
]

const feedMainUrls = [
  'https://www.are.na/alice/feed/rss',
  'https://www.are.na/carol/typefaces-x1y2z3a4b5/feed/rss',
  'https://www.are.na/editorial/feed/rss',
]

const feedLeftAloneUrls = [
  'http://are.na/jane-artist/feed/rss/',
  'http://www.are.na/bob/reading-notes/feed/rss/',
  'https://are.na/jane-artist/reading-list/feed/rss/',
  'http://are.na/editorial/feed/rss/',
  'http://are.na/jane-artist/feed/rss/',
  'https://www.are.na/alice',
  'https://example.com/alice/feed/rss',
]

const pageCases: Array<PageCase> = [
  ['https://www.are.na/alice-smith', 'profile', { username: 'alice-smith' }],
  ['https://www.are.na/bob-jones/followers', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/channels', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/blocks', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/table', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/feed/rss', 'profile', { username: 'bob-jones' }],
  [
    'https://www.are.na/bob-jones/good-sign-offs',
    'channel',
    { username: 'bob-jones', channel: 'good-sign-offs' },
  ],
  [
    'https://www.are.na/bob-jones/good-sign-offs/table',
    'channel',
    { username: 'bob-jones', channel: 'good-sign-offs' },
  ],
  ['https://www.are.na/editorial', 'editorial', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://are.na/alice-smith', 'profile', { username: 'alice-smith' }],
  ['https://www.are.na/bob-jones/Feed/rss', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/Editorial/learning-to-float', 'editorial', {}],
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
      const exactRead = arena.feeds.readUrl(value)

      expect(arena.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

    it('should return undefined for the editorial feed with its path in another letter case', () => {
      const value = 'https://www.are.na/Editorial/Feed/RSS'

      expect(arena.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(arena.feeds.getFeedHint(value)).toEqual(expected)
      })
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

      expect(arena.feeds.getFeedUrl('profile', { values: value })).toBe(expected)
    })

    it('should build the feed of a channel', () => {
      const value = {
        username: 'bob',
        channel: 'reading-notes',
      }
      const expected = 'https://www.are.na/bob/reading-notes/feed/rss'

      expect(arena.feeds.getFeedUrl('channel', { values: value })).toBe(expected)
    })

    it('should return undefined for the channel feed without a channel', () => {
      const value = { username: 'bob' }

      expect(arena.feeds.getFeedUrl('channel', { values: value })).toBeUndefined()
    })

    it('should return undefined for the profile feed without a username', () => {
      const value = {}

      expect(arena.feeds.getFeedUrl('profile', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = arena.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [arena])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = arena.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [arena])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [arena])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [arena])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.are.na/bob-jones/Following'
      const page = arena.pages.readUrl(value)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = arena.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(arena.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = arena.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should read the share image as a placeholder', () => {
      const value = 'https://www.are.na/og-image.png'
      const expected = 'placeholder'
      const key = arena.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should build the API URL of a channel with its pointer', () => {
      const value = { channel: 'arena-influences' }
      const expected: FaviconEntry = {
        uri: 'https://api.are.na/v2/channels/arena-influences?per=1',
        key: 'api',
        pointers: ['/user/avatar_image/display'],
      }

      expect(arena.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should write the medium rendition as the large one, keeping its cache key', () => {
      const value =
        'https://static.avatars.are.na/4094/medium_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'
      const expected =
        'https://static.avatars.are.na/4094/large_f3db7f44de1bb70e00b733c71b6ac80e.jpg?1496713662'

      expect(arena.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
