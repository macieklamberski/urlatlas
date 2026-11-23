import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { instatus } from './instatus.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.instatus.com/history.rss', { key: 'instatus:history', format: 'rss' }],
  ['https://example.instatus.com/history.atom', { key: 'instatus:history', format: 'atom' }],
  ['http://example.instatus.com/history.atom', { key: 'instatus:history', format: 'atom' }],
  ['https://example.instatus.com/en-us/history.rss', { key: 'instatus:history', format: 'rss' }],
  ['https://example.instatus.com/en-us/history.atom', { key: 'instatus:history', format: 'atom' }],
  ['https://example.instatus.com/de/history.atom', { key: 'instatus:history', format: 'atom' }],
  ['https://example.instatus.com/fil/history.rss', { key: 'instatus:history', format: 'rss' }],
  ['https://example.instatus.com/zh-hant/history.rss', { key: 'instatus:history', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.instatus.com/en-us/history.rss', 'https://example.instatus.com/history.rss'],
  ['https://example.instatus.com/de/history.atom', 'https://example.instatus.com/history.atom'],
  ['https://example.instatus.com/zh-hant/history.rss', 'https://example.instatus.com/history.rss'],
]

const pageCases: Array<PageCase> = [
  ['https://alice.instatus.com/', 'status', { host: 'alice.instatus.com', scheme: 'https' }],
  ['https://instatus.com/', 'platform', { scheme: 'https' }],
  [
    'https://example.instatus.com/en-us/history.rss',
    'status',
    { host: 'example.instatus.com', tail: 'en-us/history.rss', scheme: 'https' },
  ],
  [
    'https://example.instatus.com/en-us/history.atom',
    'status',
    { host: 'example.instatus.com', tail: 'en-us/history.atom', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://status.example.com/zh-tw',
  'https://status.example.com/',
  'https://status.example.com/history',
  'https://status.example.com/default/cmsg8106700fq1aoau4cl0ddt',
  'https://status.example.com/zh-tw/history/1',
  'not-a-url',
]

describe('instatus', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(instatus.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a feed with www before the status subdomain', () => {
      const value = 'https://www.example.instatus.com/history.rss'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page on a status subdomain', () => {
      const value = 'https://example.instatus.com/history'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a segment that is not a language', () => {
      const value = 'https://example.instatus.com/incidents/history.rss'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a well-formed code that names no language', () => {
      const value = 'https://example.instatus.com/xx/history.rss'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://status.example.com/history.rss'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://instatus.com/history.rss'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.instatus.com/history.rss'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.instatus.com/history.rss'

      expect(instatus.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS history feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.instatus.com',
      }
      const expected = 'https://example.instatus.com/history.rss'

      expect(instatus.feeds.getFeedUrl('history', value, 'rss')).toBe(expected)
    })

    it('should build the Atom history feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.instatus.com',
      }
      const expected = 'https://example.instatus.com/history.atom'

      expect(instatus.feeds.getFeedUrl('history', value, 'atom')).toBe(expected)
    })

    it('should build the history feed of a page on its own domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'status.example.com',
      }
      const expected = 'http://status.example.com/history.rss'

      expect(instatus.feeds.getFeedUrl('history', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the history feed without a host', () => {
      const value = {}

      expect(instatus.feeds.getFeedUrl('history', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS history feed bare and under a language', () => {
      const value = {
        scheme: 'https',
        host: 'example.instatus.com',
        language: 'de',
      }
      const expected: FeedEntry = {
        uri: [
          'https://example.instatus.com/history.rss',
          'https://example.instatus.com/de/history.rss',
        ],
        hint: {
          key: 'instatus:history',
          format: 'rss',
        },
      }

      expect(instatus.feeds.getFeedSpellings('history', value, 'rss')).toEqual(expected)
    })

    it('should return only the bare feed for a code that names no language', () => {
      const value = {
        scheme: 'https',
        host: 'example.instatus.com',
        language: 'xx',
      }
      const expected: FeedEntry = {
        uri: 'https://example.instatus.com/history.atom',
        hint: {
          key: 'instatus:history',
          format: 'atom',
        },
      }

      expect(instatus.feeds.getFeedSpellings('history', value, 'atom')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the history feed on the host of a status page', () => {
      const value = 'https://status.example.com/default/cmsg8106700fq1aoau4cl0ddt'
      const expected = 'https://status.example.com/history.rss'
      const pageFeeds = instatus.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('history', {}, 'rss')).toBe(expected)
    })

    it('should build the history feed without the language of a translated page', () => {
      const value = 'https://status.example.com/zh-tw/history/1'
      const expected = 'https://status.example.com/history.atom'
      const pageFeeds = instatus.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('history', {}, 'atom')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [instatus])).toBe(expected)
    })

    it('should return undefined for a history feed already on its main URL', () => {
      const value = 'https://example.instatus.com/history.rss'

      expect(getMainFeedUrl(value, [instatus])).toBeUndefined()
    })

    it('should return undefined for a history feed over http', () => {
      const value = 'http://example.instatus.com/history.atom'

      expect(getMainFeedUrl(value, [instatus])).toBeUndefined()
    })

    it('should return undefined for a feed under a code that names no language', () => {
      const value = 'https://example.instatus.com/xx/history.rss'

      expect(getMainFeedUrl(value, [instatus])).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://status.example.com/de/history.rss'

      expect(getMainFeedUrl(value, [instatus])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = instatus.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(instatus.pages.read(value)).toBeUndefined()
    })
  })
})
