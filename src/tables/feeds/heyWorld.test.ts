import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import { heyWorld } from './heyWorld.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://world.hey.com/alice/feed.atom', { key: 'hey-world:blog' }],
  ['http://world.hey.com/alice/feed.atom', { key: 'hey-world:blog' }],
]

const feedLeftAloneUrls = ['https://world.hey.com/alice/feed.atom/']

describe('heyWorld', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(heyWorld, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://world.hey.com/alice'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://world.hey.com/alice/hello-world-1a2b3c4d'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path with no username', () => {
      const value = 'https://world.hey.com/feed.atom'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a post', () => {
      const value = 'https://world.hey.com/alice/posts/feed.atom'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under another extension', () => {
      const value = 'https://world.hey.com/alice/feed.rss'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on hey.com', () => {
      const value = 'https://hey.com/alice/feed.atom'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain of hey.com', () => {
      const value = 'https://app.hey.com/alice/feed.atom'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/feed.atom'

      expect(heyWorld.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://world.hey.com/alice/feed.atom'

      expect(heyWorld.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(heyWorld.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should keep the scheme of an http blog feed', () => {
      const value = 'http://world.hey.com/alice/feed.atom'
      const expected = 'http://world.hey.com/alice/feed.atom'

      expect(heyWorld.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a blog feed with a trailing slash', () => {
      const value = 'http://world.hey.com/alice/feed.atom/'

      expect(heyWorld.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://world.hey.com/alice'

      expect(heyWorld.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
