import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { postype } from './postype.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.postype.com/@example/rss', { key: 'postype:posts' }],
  ['http://www.postype.com/@example/rss', { key: 'postype:posts' }],
  ['https://example.postype.com/rss', { key: 'postype:posts' }],
  ['http://example.postype.com/rss', { key: 'postype:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://postype.com/@example/rss', { key: 'postype:posts' }],
  ['https://www.postype.com/@example/rss/', { key: 'postype:posts' }],
  ['https://example.postype.com/rss/', { key: 'postype:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.postype.com/@example/rss', 'https://www.postype.com/@example/rss'],
  ['https://example.postype.com/rss', 'https://www.postype.com/@example/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://postype.com/@example/rss', 'https://www.postype.com/@example/rss'],
  ['https://www.postype.com/@example/rss/', 'https://www.postype.com/@example/rss'],
  ['https://www.postype.com/@example/rss/', 'https://www.postype.com/@example/rss'],
  ['http://example.postype.com/rss/', 'https://www.postype.com/@example/rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.postype.com/',
    'subdomain',
    { channel: 'example', domain: 'postype.com', scheme: 'https' },
  ],
  [
    'http://example.postype.com/',
    'subdomain',
    { channel: 'example', domain: 'postype.com', scheme: 'http' },
  ],
  ['https://www.postype.com/@example', 'channel', { channel: 'example' }],
  ['https://www.postype.com/@example/post/23216701', 'post', { channel: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://postype.com/@example', 'channel', { channel: 'example' }],
  ['https://postype.com/@example/', 'channel', { channel: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://www.postype.com/@',
  'https://www.postype.com/explore',
  'https://www.postype.com/',
  'https://a.b.postype.com',
  'https://example.com/@example',
  'not-a-url',
]

describe('postype', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = postype.feeds.readUrl(value)

      expect(postype.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.postype.com/@example'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://www.postype.com/@example/post/23216701'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home of a channel subdomain', () => {
      const value = 'https://example.postype.com/'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host without a channel', () => {
      const value = 'https://www.postype.com/rss'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain without a channel', () => {
      const value = 'https://postype.com/rss'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path without the at sign', () => {
      const value = 'https://www.postype.com/example/rss'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path on a channel subdomain', () => {
      const value = 'https://example.postype.com/@example/rss'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://a.b.postype.com/rss'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path on another host', () => {
      const value = 'https://example.com/@example/rss'

      expect(postype.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(postype.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a channel', () => {
      const value = { channel: 'example' }
      const expected = 'https://www.postype.com/@example/rss'

      expect(postype.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed on the channel subdomain a page is on', () => {
      const value = 'https://example.postype.com/'
      const expected = 'https://example.postype.com/rss'
      const pageFeeds = postype.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http channel subdomain', () => {
      const value = 'http://example.postype.com/'
      const expected = 'http://example.postype.com/rss'
      const pageFeeds = postype.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed on www.postype.com for a channel given on a subdomain page', () => {
      const value = 'https://example.postype.com/'
      const params = { channel: 'example' }
      const expected = 'https://www.postype.com/@example/rss'
      const pageFeeds = postype.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should return undefined for the posts feed without a channel or a page', () => {
      const value = {}

      expect(postype.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the channel feed alone without a page', () => {
      const value = { channel: 'example' }
      const expected: FeedEntry = {
        uri: 'https://www.postype.com/@example/rss',
        hint: { key: 'postype:posts' },
      }

      expect(postype.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should add the feed of the channel subdomain a page is on', () => {
      const value = 'https://example.postype.com/'
      const params = { channel: 'example' }
      const expected: FeedSpellings = {
        uri: ['https://www.postype.com/@example/rss', 'https://example.postype.com/rss'],
        hint: { key: 'postype:posts' },
      }
      const pageFeeds = postype.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = postype.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [postype])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a channel feed already on its main URL', () => {
      const value = 'https://www.postype.com/@example/rss'

      expect(getMainFeedUrl(value, [postype])).toBe(value)
    })

    it('should return undefined for a channel feed path on another host', () => {
      const value = 'http://example.com/@example/rss'

      expect(getMainFeedUrl(value, [postype])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [postype])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = postype.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(postype.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = postype.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should read the empty thumbnail as a placeholder', () => {
      const value =
        'https://d33pksfia2a94m.cloudfront.net/assets/img/empty/empty_thumbnail_seo.png?w=1000&h=500&q=65'
      const expected = 'placeholder'
      const key = postype.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should write a cover crop as the square avatar', () => {
      const value =
        'https://d3mcojo3jv0dbr.cloudfront.net/2026/02/16/10/42/1a2ffc17168638878779956409.jpg?w=1000&h=500&q=65'
      const expected =
        'https://d3mcojo3jv0dbr.cloudfront.net/2026/02/16/10/42/1a2ffc17168638878779956409.jpg?w=200&h=200'

      expect(postype.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
