import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { heyWorld } from './heyWorld.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://world.hey.com/alice/feed.atom', { key: 'hey-world:blog' }],
  ['http://world.hey.com/alice/feed.atom', { key: 'hey-world:blog' }],
]

const feedLeftAloneUrls = ['https://world.hey.com/alice/feed.atom/']

const pageCases: Array<PageCase> = [
  ['https://world.hey.com/bob', 'blog', { username: 'bob' }],
  ['https://world.hey.com/alice', 'blog', { username: 'alice' }],
  ['https://world.hey.com/alice/some-post-title', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://world.hey.com/',
  'https://example.com/',
  'https://world.hey.com',
  'https://hey.com',
  'https://example.com',
  'not-a-url',
]

describe('heyWorld', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = heyWorld.feeds.readUrl(value)

      expect(heyWorld.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://world.hey.com/alice'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://world.hey.com/alice/hello-world-1a2b3c4d'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path with no username', () => {
      const value = 'https://world.hey.com/feed.atom'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a post', () => {
      const value = 'https://world.hey.com/alice/posts/feed.atom'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under another extension', () => {
      const value = 'https://world.hey.com/alice/feed.rss'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on hey.com', () => {
      const value = 'https://hey.com/alice/feed.atom'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain of hey.com', () => {
      const value = 'https://app.hey.com/alice/feed.atom'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/feed.atom'

      expect(heyWorld.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://world.hey.com/alice/feed.atom'

      expect(heyWorld.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII username', () => {
      const value = { username: 'ålice' }
      const expected = 'https://world.hey.com/%C3%A5lice/feed.atom'

      expect(heyWorld.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed without a username', () => {
      const value = {}

      expect(heyWorld.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [heyWorld])).toBeUndefined()
    })

    it('should write an http blog feed over https', () => {
      const value = 'http://world.hey.com/alice/feed.atom'
      const expected = 'https://world.hey.com/alice/feed.atom'

      expect(getMainFeedUrl(value, [heyWorld])).toBe(expected)
    })

    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://world.hey.com/alice/feed.atom'

      expect(getMainFeedUrl(value, [heyWorld])).toBe(value)
    })

    it('should return undefined for a blog feed with a trailing slash', () => {
      const value = 'http://world.hey.com/alice/feed.atom/'

      expect(getMainFeedUrl(value, [heyWorld])).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://world.hey.com/alice'

      expect(getMainFeedUrl(value, [heyWorld])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = heyWorld.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(heyWorld.pages.readUrl(value)).toBeUndefined()
    })
  })
})
