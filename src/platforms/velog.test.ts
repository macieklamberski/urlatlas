import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { velog } from './velog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://v2.velog.io/rss/alice_dev', { key: 'velog:posts' }],
  ['https://v2.velog.io/rss/@alice_dev', { key: 'velog:posts' }],
  ['https://v2.velog.io/rss/%EA%B9%80', { key: 'velog:posts' }],
  ['http://v2.velog.io/rss/alice_dev', { key: 'velog:posts' }],
  ['https://api.velog.io/rss/alice_dev', { key: 'velog:posts' }],
  ['https://v2.velog.io/rss', { key: 'velog:trending' }],
  ['https://api.velog.io/rss', { key: 'velog:trending' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://api.velog.io/rss/alice_dev', 'https://v2.velog.io/rss/alice_dev'],
  ['https://api.velog.io/rss/@alice_dev', 'https://v2.velog.io/rss/@alice_dev'],
  ['https://api.velog.io/rss', 'https://v2.velog.io/rss'],
  ['http://v2.velog.io/rss/alice_dev', 'https://v2.velog.io/rss/alice_dev'],
  ['http://v2.velog.io/rss', 'https://v2.velog.io/rss'],
]

const feedLeftAloneUrls = ['https://v2.velog.io/rss/alice_dev/', 'https://v2.velog.io/rss/']

const pageCases: Array<PageCase> = [
  ['https://velog.io/@alice', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/posts', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/series', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/about', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/some-post-slug', 'user', { username: 'alice' }],
  ['https://velog.io/@%EA%B9%80', 'user', { username: '김' }],
  ['https://velog.io/@%E0%A4%A', 'user', { username: '%E0%A4%A' }],
  ['https://velog.io/tags/react', 'home', {}],
  ['https://velog.io/', 'home', {}],
  ['https://velog.io', 'home', {}],
  ['https://velog.io/trending', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.velog.io/@alice', 'user', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/@alice',
  'https://example.com',
  'not-a-url',
]

describe('velog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = velog.feeds.readUrl(value)

      expect(velog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://velog.io/@alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://velog.io/rss/alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user feed', () => {
      const value = 'https://v2.velog.io/rss/alice_dev/posts'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path outside /rss', () => {
      const value = 'https://v2.velog.io/atom/alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts feed with its route in another letter case', () => {
      const value = 'https://v2.velog.io/RSS/alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the trending feed', () => {
      const expected = 'https://v2.velog.io/rss'

      expect(velog.feeds.getFeedUrl('trending')).toBe(expected)
    })

    it('should build the posts feed of a user', () => {
      const value = { username: 'alice_dev' }
      const expected = 'https://v2.velog.io/rss/alice_dev'

      expect(velog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should encode a non-ASCII username', () => {
      const value = { username: '김' }
      const expected = 'https://v2.velog.io/rss/%EA%B9%80'

      expect(velog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(velog.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the trending feed on v2.velog.io and on api.velog.io', () => {
      const expected: FeedSpellings = {
        uri: ['https://v2.velog.io/rss', 'https://api.velog.io/rss'],
        hint: { key: 'velog:trending' },
      }

      expect(velog.feeds.getFeedSpellings('trending')).toEqual(expected)
    })

    it('should return the posts feed on v2.velog.io and on api.velog.io', () => {
      const value = { username: 'alice_dev' }
      const expected: FeedSpellings = {
        uri: ['https://v2.velog.io/rss/alice_dev', 'https://api.velog.io/rss/alice_dev'],
        hint: { key: 'velog:posts' },
      }

      expect(velog.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [velog])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = velog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [velog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://v2.velog.io/rss/alice_dev'

      expect(getMainFeedUrl(value, [velog])).toBe(value)
    })

    it('should keep the trending feed already on its main URL', () => {
      const value = 'https://v2.velog.io/rss'

      expect(getMainFeedUrl(value, [velog])).toBe(value)
    })

    it('should return undefined for a posts feed with a trailing slash', () => {
      const value = 'https://api.velog.io/rss/alice_dev/'

      expect(getMainFeedUrl(value, [velog])).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://velog.io/rss/alice_dev'

      expect(getMainFeedUrl(value, [velog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = velog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(velog.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = velog.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should read the default thumbnail on velcdn.com as a placeholder', () => {
      const value = 'https://velcdn.com/images/user-thumbnail.png'
      const expected = 'placeholder'
      const key = velog.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should escape a quote and a backslash in the name of a user', () => {
      const value = { username: 'al"i\\ce' }
      const expected: FaviconEntry = {
        uri: 'https://v2.velog.io/graphql?query={user(username:%22al\\%22i\\\\ce%22){profile{thumbnail}}}',
        key: 'api',
        pointers: ['/data/user/profile/thumbnail'],
      }

      expect(velog.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should write an upload as its square crop', () => {
      const value = 'https://velog.velcdn.com/images/alice/profile/0f3c/avatar.png'
      const expected =
        'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/images/alice/profile/0f3c/avatar.png'

      expect(velog.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should write an upload on the old host as its square crop', () => {
      const value = 'https://images.velog.io/images/alice/profile/0f3c/avatar.png'
      const expected =
        'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/images/alice/profile/0f3c/avatar.png'

      expect(velog.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should write a profile thumbnail as its square crop', () => {
      const value = 'https://images.velog.io/profiles/alice/thumbnails/1545967641.548.jpeg'
      const expected =
        'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/profiles/alice/thumbnails/1545967641.548.jpeg'

      expect(velog.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should keep the square crop of a profile thumbnail', () => {
      const value =
        'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/profiles/alice/thumbnails/1545967641.548.jpeg'
      const expected =
        'https://velog.velcdn.com/cdn-cgi/image/width=256,height=256,fit=cover/profiles/alice/thumbnails/1545967641.548.jpeg'

      expect(velog.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should read the default thumbnail as a placeholder', () => {
      const value = 'https://velog.velcdn.com/images/user-thumbnail.png'
      const expected = 'placeholder'
      const key = velog.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should build the GraphQL URL of a user with raw braces and its pointer', () => {
      const value = { username: 'alice' }
      const expected: FaviconEntry = {
        uri: 'https://v2.velog.io/graphql?query={user(username:%22alice%22){profile{thumbnail}}}',
        key: 'api',
        pointers: ['/data/user/profile/thumbnail'],
      }

      expect(velog.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })
  })
})
