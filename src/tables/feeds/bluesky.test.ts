import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { bluesky } from './bluesky.js'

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
    'http://bsky.app/profile/alice.bsky.social/rss',
  ],
  [
    'http://bsky.app/profile/alice.bsky.social/rss',
    'http://bsky.app/profile/alice.bsky.social/rss',
  ],
  [
    'http://main.bsky.dev/profile/alice.bsky.social/rss',
    'http://main.bsky.dev/profile/alice.bsky.social/rss',
  ],
  [
    'https://web-cdn.bsky.app/profile/did:web:localhost%3A2583/rss',
    'https://bsky.app/profile/did:web:localhost%3A2583/rss',
  ],
]

const feedLeftAloneUrls = [
  'https://bsky.app/profile/alice.bsky.social/rss/',
  'https://bsky.app/profile/alice.bsky.social/post/rss',
]

describe('bluesky', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bluesky, [value, expected], false)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://bsky.app/profile/alice.bsky.social'

      expect(bluesky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://bsky.app/profile/alice.bsky.social/post/3mys5hihpoc2v'

      expect(bluesky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path with no handle', () => {
      const value = 'https://bsky.app/profile/rss'

      expect(bluesky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a handle feed outside /profile', () => {
      const value = 'https://bsky.app/alice.bsky.social/rss'

      expect(bluesky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another subdomain of bsky.app', () => {
      const value = 'https://staging.bsky.app/profile/alice.bsky.social/rss'

      expect(bluesky.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/profile/alice.bsky.social/rss'

      expect(bluesky.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a handle', () => {
      const value = { handle: 'alice.bsky.social' }
      const expected = 'https://bsky.app/profile/alice.bsky.social/rss'

      expect(bluesky.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a DID with its colons as written', () => {
      const value = { handle: 'did:plc:abcdefghijklmnopqrstuvwx' }
      const expected = 'https://bsky.app/profile/did:plc:abcdefghijklmnopqrstuvwx/rss'

      expect(bluesky.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(bluesky.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(bluesky, [value, expected], false)
    })

    it('should keep a feed already on bsky.app over https', () => {
      const value = 'https://bsky.app/profile/alice.bsky.social/rss'

      expect(bluesky.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a feed on main.bsky.dev, which is no alias of bsky.app', () => {
      const value = 'https://main.bsky.dev/profile/alice.bsky.social/rss'

      expect(bluesky.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a web-cdn.bsky.app feed with a trailing slash', () => {
      const value = 'https://web-cdn.bsky.app/profile/alice.bsky.social/rss/'

      expect(bluesky.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://web-cdn.bsky.app/profile/alice.bsky.social'

      expect(bluesky.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
