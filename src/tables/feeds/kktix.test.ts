import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { kktix } from './kktix.js'

const feedClaimValues: Array<string> = [
  'https://example.kktix.cc/events.atom?locale=zh-TW',
  'https://example.kktix.cc/events.atom',
  'https://example.kktix.cc/events.atom?locale=ja',
  'https://example.kktix.cc/events.atom?locale=en',
  'http://example.kktix.cc/events.atom',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.kktix.cc/events.atom?locale=zh-TW', 'https://example.kktix.cc/events.atom'],
  ['https://example.kktix.cc/events.atom?locale=ja', 'https://example.kktix.cc/events.atom'],
  ['http://example.kktix.cc/events.atom?locale=zh-TW', 'http://example.kktix.cc/events.atom'],
]

describe('kktix', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the events hint of %s', (value) => {
      expectFeedHint(kktix, [value, { key: 'kktix:events' }], false)
    })

    it('should return undefined for the events feed with a locale value that is no locale', () => {
      const value = 'https://example.kktix.cc/events.atom?locale=1'

      expect(kktix.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an organizer page', () => {
      const value = 'https://example.kktix.cc/events'

      expect(kktix.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events feed on the www subdomain', () => {
      const value = 'https://www.kktix.cc/events.atom'

      expect(kktix.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events feed on the apex', () => {
      const value = 'https://kktix.cc/events.atom'

      expect(kktix.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the events feed on a nested subdomain', () => {
      const value = 'https://a.example.kktix.cc/events.atom'

      expect(kktix.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/events.atom?locale=zh-TW'

      expect(kktix.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the events feed of an organizer', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
      }
      const expected = 'https://example.kktix.cc/events.atom'

      expect(kktix.getFeedUrl('events', { values: value })).toBe(expected)
    })

    it('should keep the http scheme', () => {
      const value = {
        scheme: 'http',
        host: 'example.kktix.cc',
      }
      const expected = 'http://example.kktix.cc/events.atom'

      expect(kktix.getFeedUrl('events', { values: value })).toBe(expected)
    })

    it('should build the events feed over https without a scheme', () => {
      const value = { host: 'example.kktix.cc' }
      const expected = 'https://example.kktix.cc/events.atom'

      expect(kktix.getFeedUrl('events', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the events feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
      }
      const expected: FeedEntry = {
        uri: 'https://example.kktix.cc/events.atom',
        hint: { key: 'kktix:events' },
      }

      expect(kktix.getFeedEntry('events', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the events feed alone without a locale', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
      }
      const expected: FeedEntry = {
        uri: 'https://example.kktix.cc/events.atom',
        hint: { key: 'kktix:events' },
      }

      expect(kktix.getFeedSpellings('events', { values: value })).toEqual(expected)
    })

    it('should add the spelling of a locale passed', () => {
      const value = {
        scheme: 'https',
        host: 'example.kktix.cc',
        locale: 'en',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.kktix.cc/events.atom',
          'https://example.kktix.cc/events.atom?locale=en',
        ],
        hint: { key: 'kktix:events' },
      }

      expect(kktix.getFeedSpellings('events', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the events feed on the host of an organizer page', () => {
      const value = 'https://example.kktix.cc/'
      const expected = 'https://example.kktix.cc/events.atom'
      const pageFeeds = kktix.forSite(value)

      expect(pageFeeds?.getFeedUrl('events')).toBe(expected)
    })

    it('should keep the http scheme of an organizer page', () => {
      const value = 'http://example.kktix.cc/events/meetup'
      const expected = 'http://example.kktix.cc/events.atom'
      const pageFeeds = kktix.forSite(value)

      expect(pageFeeds?.getFeedUrl('events')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should return the main URL of %s', (value, expected) => {
      expectMainFeedUrl(kktix, [value, expected], false)
    })

    it('should keep the main events feed', () => {
      const value = 'https://example.kktix.cc/events.atom'

      expect(kktix.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for the events feed with a locale value that is no locale', () => {
      const value = 'https://example.kktix.cc/events.atom?locale=1'

      expect(kktix.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
