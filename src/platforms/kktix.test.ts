import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { kktix } from './kktix.js'

const feedClaimValues: Array<string> = [
  'https://example.kktix.cc/events.atom?locale=zh-TW',
  'https://example.kktix.cc/events.atom',
  'https://example.kktix.cc/events.atom?locale=ja',
  'https://example.kktix.cc/events.atom?locale=en',
  'http://example.kktix.cc/events.atom',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.kktix.cc/events.atom', 'https://example.kktix.cc/events.atom?locale=zh-TW'],
  [
    'https://example.kktix.cc/events.atom?locale=ja',
    'https://example.kktix.cc/events.atom?locale=zh-TW',
  ],
  ['http://example.kktix.cc/events.atom', 'http://example.kktix.cc/events.atom?locale=zh-TW'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.kktix.cc/',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'https' },
  ],
  [
    'https://example.kktix.cc/events/a1b2c3d4',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', tail: 'events/a1b2c3d4', scheme: 'https' },
  ],
  [
    'https://EXAMPLE.kktix.cc/',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'https' },
  ],
  [
    'http://example.kktix.cc/',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', scheme: 'http' },
  ],
  [
    'https://example.kktix.cc/events.atom?locale=ja',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', tail: 'events.atom', scheme: 'https' },
  ],
  [
    'https://example.kktix.cc/events.atom',
    'organizer',
    { organizer: 'example', domain: 'kktix.cc', tail: 'events.atom', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.kktix.cc/',
  'https://kktix.cc/',
  'https://a.example.kktix.cc/',
  'https://example.com/',
  'not-a-url',
]

describe('kktix', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the events hint of %s', (value) => {
      const expected: FeedHint = { key: 'kktix:events' }

      expect(kktix.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the events feed with a locale value that is no locale', () => {
      const value = 'https://example.kktix.cc/events.atom?locale=1'

      expect(kktix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an organizer page', () => {
      const value = 'https://example.kktix.cc/events'

      expect(kktix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events feed on the www subdomain', () => {
      const value = 'https://www.kktix.cc/events.atom'

      expect(kktix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events feed on the apex', () => {
      const value = 'https://kktix.cc/events.atom'

      expect(kktix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events feed on a nested subdomain', () => {
      const value = 'https://a.example.kktix.cc/events.atom'

      expect(kktix.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/events.atom?locale=zh-TW'

      expect(kktix.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the events feed of an organizer', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
      }
      const expected = 'https://example.kktix.cc/events.atom?locale=zh-TW'

      expect(kktix.feeds.getFeedUrl('events', value)).toBe(expected)
    })

    it('should keep the http scheme', () => {
      const value = {
        scheme: 'http',
        host: 'example.kktix.cc',
      }
      const expected = 'http://example.kktix.cc/events.atom?locale=zh-TW'

      expect(kktix.feeds.getFeedUrl('events', value)).toBe(expected)
    })

    it('should return undefined for the events feed without a scheme', () => {
      const value = { host: 'example.kktix.cc' }

      expect(kktix.feeds.getFeedUrl('events', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the events feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
      }
      const expected: FeedEntry = {
        uri: 'https://example.kktix.cc/events.atom?locale=zh-TW',
        hint: { key: 'kktix:events' },
      }

      expect(kktix.feeds.getFeedEntry('events', value)).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the events feed with and without the locale', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
      }
      const expected: FeedEntry = {
        uri: [
          'https://example.kktix.cc/events.atom?locale=zh-TW',
          'https://example.kktix.cc/events.atom',
        ],
        hint: { key: 'kktix:events' },
      }

      expect(kktix.feeds.getFeedSpellings('events', value)).toEqual(expected)
    })

    it('should add the spelling of a locale passed', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
        locale: 'en',
      }
      const expected: FeedEntry = {
        uri: [
          'https://example.kktix.cc/events.atom?locale=zh-TW',
          'https://example.kktix.cc/events.atom',
          'https://example.kktix.cc/events.atom?locale=en',
        ],
        hint: { key: 'kktix:events' },
      }

      expect(kktix.feeds.getFeedSpellings('events', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the events feed on the host of an organizer page', () => {
      const value = 'https://example.kktix.cc/'
      const expected = 'https://example.kktix.cc/events.atom?locale=zh-TW'
      const pageFeeds = kktix.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('events')).toBe(expected)
    })

    it('should keep the http scheme of an organizer page', () => {
      const value = 'http://example.kktix.cc/events/meetup'
      const expected = 'http://example.kktix.cc/events.atom?locale=zh-TW'
      const pageFeeds = kktix.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('events')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return the main URL of %s', (value, expected) => {
      expect(getMainFeedUrl(value, [kktix])).toBe(expected)
    })

    it('should return undefined for the main events feed', () => {
      const value = 'https://example.kktix.cc/events.atom?locale=zh-TW'

      expect(getMainFeedUrl(value, [kktix])).toBeUndefined()
    })

    it('should return undefined for the events feed with a locale value that is no locale', () => {
      const value = 'https://example.kktix.cc/events.atom?locale=1'

      expect(getMainFeedUrl(value, [kktix])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = kktix.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(kktix.pages.read(value)).toBeUndefined()
    })
  })
})
