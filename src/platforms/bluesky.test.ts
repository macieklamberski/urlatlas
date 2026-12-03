import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bluesky } from './bluesky.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase, PlayerCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bsky.app/profile/alice.bsky.social/rss', { key: 'bluesky:posts' }],
  ['http://bsky.app/profile/alice.bsky.social/rss', { key: 'bluesky:posts' }],
  ['https://bsky.app/profile/did:plc:abcdefghijklmnopqrstuvwx/rss', { key: 'bluesky:posts' }],
  ['https://bsky.app/profile/bob.bsky.social%20%20/rss', { key: 'bluesky:posts' }],
  ['https://web-cdn.bsky.app/profile/alice.bsky.social/rss', { key: 'bluesky:posts' }],
  [
    'https://web-cdn.bsky.app/profile/did:plc:abcdefghijklmnopqrstuvwx/rss',
    { key: 'bluesky:posts' },
  ],
  ['https://main.bsky.dev/profile/alice.bsky.social/rss', { key: 'bluesky:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://web-cdn.bsky.app/profile/alice.bsky.social/rss',
    'https://bsky.app/profile/alice.bsky.social/rss',
  ],
  [
    'https://web-cdn.bsky.app/profile/did:plc:abcdefghijklmnopqrstuvwx/rss',
    'https://bsky.app/profile/did:plc:abcdefghijklmnopqrstuvwx/rss',
  ],
  [
    'https://web-cdn.bsky.app/profile/bob.bsky.social%20%20/rss',
    'https://bsky.app/profile/bob.bsky.social%20%20/rss',
  ],
  [
    'http://web-cdn.bsky.app/profile/alice.bsky.social/rss',
    'https://bsky.app/profile/alice.bsky.social/rss',
  ],
  [
    'http://bsky.app/profile/alice.bsky.social/rss',
    'https://bsky.app/profile/alice.bsky.social/rss',
  ],
  [
    'http://main.bsky.dev/profile/alice.bsky.social/rss',
    'https://main.bsky.dev/profile/alice.bsky.social/rss',
  ],
]

const feedLeftAloneUrls = ['https://bsky.app/profile/alice.bsky.social/rss/']

const pageCases: Array<PageCase> = [
  [
    'https://bsky.app/profile/user.bsky.social',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/example.com',
    'profile',
    { host: 'bsky.app', handle: 'example.com', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/did:plc:z72i7hdynmk6r22z27h6tvur',
    'profile',
    { host: 'bsky.app', handle: 'did:plc:z72i7hdynmk6r22z27h6tvur', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/user.bsky.social/post/123',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://bsky.app/profile/user.bsky.social/followers',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://deer.social/profile/user.bsky.social',
    'profile',
    { host: 'deer.social', handle: 'user.bsky.social', scheme: 'https' },
  ],
  [
    'https://main.bsky.dev/profile/user.bsky.social',
    'profile',
    { host: 'main.bsky.dev', handle: 'user.bsky.social', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://bsky.app/Profile/user.bsky.social',
    'profile',
    { host: 'bsky.app', handle: 'user.bsky.social', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://bsky.app/profile',
  'https://bsky.app/profile/',
  'https://bsky.app/about',
  'https://bsky.app/settings',
  'https://bsky.app/',
  'https://example.com/profile/user',
  'https://example.com/user',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y',
    'post',
    { handle: 'did:plc:z72i7hdynmk6r22z27h6tvur', rkey: '3kgaz2bsxbs2y' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://bsky.app/profile/alice.bsky.social/post/3kgaz2bsxbs2y',
  'https://embed.bsky.app/embed/alice.bsky.social/app.bsky.feed.like/3kgaz2bsxbs2y',
  'https://example.com/embed/alice.bsky.social/app.bsky.feed.post/3kgaz2bsxbs2y',
]

describe('bluesky', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bluesky.feeds.readUrl(value)

      expect(bluesky.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://bsky.app/profile/alice.bsky.social'

      expect(bluesky.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://bsky.app/profile/alice.bsky.social/post/3mys5hihpoc2v'

      expect(bluesky.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path with no handle', () => {
      const value = 'https://bsky.app/profile/rss'

      expect(bluesky.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a handle feed outside /profile', () => {
      const value = 'https://bsky.app/alice.bsky.social/rss'

      expect(bluesky.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another subdomain of bsky.app', () => {
      const value = 'https://staging.bsky.app/profile/alice.bsky.social/rss'

      expect(bluesky.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/profile/alice.bsky.social/rss'

      expect(bluesky.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a handle', () => {
      const value = { handle: 'alice.bsky.social' }
      const expected = 'https://bsky.app/profile/alice.bsky.social/rss'

      expect(bluesky.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a DID with its colons as written', () => {
      const value = { handle: 'did:plc:abcdefghijklmnopqrstuvwx' }
      const expected = 'https://bsky.app/profile/did:plc:abcdefghijklmnopqrstuvwx/rss'

      expect(bluesky.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should encode spaces in a handle', () => {
      const value = { handle: 'bob.bsky.social  ' }
      const expected = 'https://bsky.app/profile/bob.bsky.social%20%20/rss'

      expect(bluesky.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a handle', () => {
      const value = {}

      expect(bluesky.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [bluesky])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = bluesky.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bluesky])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed already on bsky.app over https', () => {
      const value = 'https://bsky.app/profile/alice.bsky.social/rss'

      expect(getMainFeedUrl(value, [bluesky])).toBe(value)
    })

    it('should keep a feed on main.bsky.dev, which is no alias of bsky.app', () => {
      const value = 'https://main.bsky.dev/profile/alice.bsky.social/rss'

      expect(getMainFeedUrl(value, [bluesky])).toBe(value)
    })

    it('should return undefined for a web-cdn.bsky.app feed with a trailing slash', () => {
      const value = 'https://web-cdn.bsky.app/profile/alice.bsky.social/rss/'

      expect(getMainFeedUrl(value, [bluesky])).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://web-cdn.bsky.app/profile/alice.bsky.social'

      expect(getMainFeedUrl(value, [bluesky])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bluesky.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bluesky.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://bsky.app/Profile/user.bsky.social'
      const page = bluesky.pages.readUrl(value)

      expect(page?.key).toBe('profile')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = bluesky.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      const player: UrlMatch<string, UrlRow> | undefined = bluesky.embeds.readUrl(value)

      expect(player?.key).toBe(key)
      expect(player?.values).toEqual(params)
      expect(player?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(bluesky.embeds.readUrl(value)).toBeUndefined()
    })

    it('should build the player of a post', () => {
      const value = {
        handle: 'did:plc:z72i7hdynmk6r22z27h6tvur',
        rkey: '3kgaz2bsxbs2y',
      }
      const expected =
        'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y'

      expect(bluesky.embeds.buildUrl('post', value)).toBe(expected)
    })
  })

  describe('favicons', () => {
    it('should build the API URL of a profile with its pointer', () => {
      const value = { handle: 'bsky.app' }
      const expected: FaviconEntry = {
        uri: 'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=bsky.app',
        key: 'api',
        pointers: ['/avatar'],
      }

      expect(bluesky.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })
  })
})
