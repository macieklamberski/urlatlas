import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { togetter } from './togetter.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://togetter.com/rss/news', { key: 'togetter:news' }],
  ['https://togetter.com/rss/hot', { key: 'togetter:hot' }],
  ['https://togetter.com/rss/recent', { key: 'togetter:recent' }],
  ['https://posfie.com/@example/rss', { key: 'togetter:curator' }],
  ['http://posfie.com/@example/rss', { key: 'togetter:curator' }],
  ['https://togetter.com/rss/id/alice_blue', { key: 'togetter:curator' }],
  ['https://togetter.com/rss/id/bob54465820', { key: 'togetter:curator' }],
  ['http://togetter.com/rss/id/alice_blue', { key: 'togetter:curator' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.togetter.com/rss/hot', { key: 'togetter:hot' }],
  ['https://www.togetter.com/rss/id/alice_blue', { key: 'togetter:curator' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://togetter.com/rss/id/alice_blue', 'https://posfie.com/@alice_blue/rss'],
  ['https://togetter.com/rss/id/bob54465820', 'https://posfie.com/@bob54465820/rss'],
  ['http://togetter.com/rss/id/alice_blue', 'https://posfie.com/@alice_blue/rss'],
  ['http://posfie.com/@example/rss', 'https://posfie.com/@example/rss'],
  ['http://togetter.com/rss/recent', 'https://togetter.com/rss/recent'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.togetter.com/rss/id/alice_blue', 'https://posfie.com/@alice_blue/rss'],
  ['https://www.togetter.com/rss/hot', 'https://togetter.com/rss/hot'],
  ['http://www.togetter.com/rss/news', 'https://togetter.com/rss/news'],
]

const feedMainUrls = [
  'https://posfie.com/@example/rss',
  'https://togetter.com/rss/news',
  'https://togetter.com/rss/hot',
  'https://togetter.com/rss/recent',
]

const feedLeftAloneUrls = [
  'https://togetter.com/id/alice_blue',
  'https://example.com/rss/id/alice_blue',
]

const pageCases: Array<PageCase> = [
  ['https://togetter.com/id/example', 'user', { username: 'example' }],
  ['https://togetter.com/recent', 'recent', {}],
  ['https://togetter.com/li/123456', 'home', {}],
  ['https://togetter.com/', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://togetter.com/Id/example', 'user', { username: 'example' }],
  ['https://www.togetter.com/id/example', 'user', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/id/example',
  'https://example.com/',
  'not-a-url',
]

describe('togetter', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = togetter.feeds.readUrl(value)

      expect(togetter.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a curator page', () => {
      const value = 'https://togetter.com/id/alice_blue'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a curator page on posfie.com', () => {
      const value = 'https://posfie.com/@example'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a summary page', () => {
      const value = 'https://togetter.com/li/123456'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name the site does not serve', () => {
      const value = 'https://togetter.com/rss/other'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posfie.com feed path without the @', () => {
      const value = 'https://posfie.com/example/rss'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posfie.com curator path on togetter.com', () => {
      const value = 'https://togetter.com/@example/rss'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the recent feed path on posfie.com', () => {
      const value = 'https://posfie.com/rss/recent'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/id/alice_blue'

      expect(togetter.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(togetter.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed', () => {
      const expected = 'https://togetter.com/rss/news'

      expect(togetter.feeds.getFeedUrl('news')).toBe(expected)
    })

    it('should build the popular feed', () => {
      const expected = 'https://togetter.com/rss/hot'

      expect(togetter.feeds.getFeedUrl('hot')).toBe(expected)
    })

    it('should build the recent feed', () => {
      const expected = 'https://togetter.com/rss/recent'

      expect(togetter.feeds.getFeedUrl('recent')).toBe(expected)
    })

    it('should build the feed of a curator on posfie.com', () => {
      const value = { username: 'alice_blue' }
      const expected = 'https://posfie.com/@alice_blue/rss'

      expect(togetter.feeds.getFeedUrl('curator', { values: value })).toBe(expected)
    })

    it('should encode a space in the username', () => {
      const value = { username: 'alice blue' }
      const expected = 'https://posfie.com/@alice%20blue/rss'

      expect(togetter.feeds.getFeedUrl('curator', { values: value })).toBe(expected)
    })

    it('should return undefined for the curator feed without a username', () => {
      const value = {}

      expect(togetter.feeds.getFeedUrl('curator', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the curator feed on posfie.com and on togetter.com', () => {
      const value = { username: 'alice_blue' }
      const expected: FeedSpellings = {
        uri: ['https://posfie.com/@alice_blue/rss', 'https://togetter.com/rss/id/alice_blue'],
        hint: { key: 'togetter:curator' },
      }

      expect(togetter.feeds.getFeedSpellings('curator', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = togetter.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [togetter])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = togetter.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [togetter])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [togetter])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [togetter])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = togetter.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(togetter.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://togetter.com/Id/example'
      const page = togetter.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = togetter.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
