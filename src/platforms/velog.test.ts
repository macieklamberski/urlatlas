import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'
import { velog } from './velog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://v3.velog.io/rss/@alice_dev', { key: 'velog:posts' }],
  ['https://v3.velog.io/rss/alice_dev', { key: 'velog:posts' }],
  ['https://v3.velog.io/rss', { key: 'velog:trending' }],
  ['https://v2.velog.io/rss/alice_dev', { key: 'velog:posts' }],
  ['https://v2.velog.io/rss/@alice_dev', { key: 'velog:posts' }],
  ['https://v2.velog.io/rss/%EA%B9%80', { key: 'velog:posts' }],
  ['http://v2.velog.io/rss/alice_dev', { key: 'velog:posts' }],
  ['https://api.velog.io/rss/alice_dev', { key: 'velog:posts' }],
  ['https://v2.velog.io/rss', { key: 'velog:trending' }],
  ['https://api.velog.io/rss', { key: 'velog:trending' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://v3.velog.io/rss/alice_dev', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://v3.velog.io/rss/@alice_dev', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://v2.velog.io/rss/alice_dev', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://v2.velog.io/rss/@alice_dev', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://api.velog.io/rss/alice_dev', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://api.velog.io/rss/@alice_dev', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://v2.velog.io/rss', 'https://v3.velog.io/rss'],
  ['https://api.velog.io/rss', 'https://v3.velog.io/rss'],
  ['http://v2.velog.io/rss/alice_dev', 'http://v3.velog.io/rss/@alice_dev'],
  ['http://v2.velog.io/rss', 'http://v3.velog.io/rss'],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://v3.velog.io/rss/@alice_dev/', { key: 'velog:posts' }],
  ['https://v3.velog.io/rss/', { key: 'velog:trending' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://v3.velog.io/rss/@alice_dev/', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://v2.velog.io/rss/alice_dev/', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://api.velog.io/rss/alice_dev/', 'https://v3.velog.io/rss/@alice_dev'],
  ['https://v3.velog.io/rss/', 'https://v3.velog.io/rss'],
  ['https://v2.velog.io/rss/', 'https://v3.velog.io/rss'],
]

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
      expectFeedHint(velog, [value, expected], false)
    })

    it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(velog, [value, expected], true)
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
      const value = 'https://v3.velog.io/rss/@alice_dev/posts'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path outside /rss', () => {
      const value = 'https://v3.velog.io/atom/@alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts feed with its route in another letter case', () => {
      const value = 'https://v3.velog.io/RSS/@alice_dev'

      expect(velog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the trending feed', () => {
      const expected = 'https://v3.velog.io/rss'

      expect(velog.feeds.getFeedUrl('trending')).toBe(expected)
    })

    it('should build the posts feed of a user', () => {
      const value = { username: 'alice_dev' }
      const expected = 'https://v3.velog.io/rss/@alice_dev'

      expect(velog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the trending feed on every host, the current one first', () => {
      const expected: FeedSpellings = {
        uri: ['https://v3.velog.io/rss', 'https://v2.velog.io/rss', 'https://api.velog.io/rss'],
        hint: { key: 'velog:trending' },
      }

      expect(velog.feeds.getFeedSpellings('trending')).toEqual(expected)
    })

    it('should return the posts feed in every spelling, the current one first', () => {
      const value = { username: 'alice_dev' }
      const expected: FeedSpellings = {
        uri: [
          'https://v3.velog.io/rss/@alice_dev',
          'https://v3.velog.io/rss/alice_dev',
          'https://v2.velog.io/rss/@alice_dev',
          'https://v2.velog.io/rss/alice_dev',
          'https://api.velog.io/rss/@alice_dev',
          'https://api.velog.io/rss/alice_dev',
        ],
        hint: { key: 'velog:posts' },
      }

      expect(velog.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(velog, [value, expected], false)
    })

    it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(velog, [value, expected], true)
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://velog.io/rss/alice_dev'

      expect(getMainFeedUrl(value, [velog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(velog.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(velog.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(velog.pages, [value, key, params], true)
      })
    })
  })
})
