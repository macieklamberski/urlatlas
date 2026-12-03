import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { firstory } from './firstory.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno', { key: 'firstory:podcast' }],
  ['http://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno', { key: 'firstory:podcast' }],
  ['https://open.firstory.me/rss/user/ckabcdefgh0123456789klmno', { key: 'firstory:podcast' }],
  ['https://open.firstory.fm/rss/user/ckabcdefgh0123456789klmno', { key: 'firstory:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
    'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
  ],
  [
    'https://open.firstory.me/rss/user/ckabcdefgh0123456789klmno',
    'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
  ],
  [
    'https://open.firstory.fm/rss/user/ckabcdefgh0123456789klmno',
    'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://open.firstory.me/user/example', 'show', { host: 'open.firstory.me', scheme: 'https' }],
  [
    'https://open.firstory.fm/story/cmabcdefgh0123456789klmno',
    'show',
    { host: 'open.firstory.fm', scheme: 'https' },
  ],
  ['https://open.firstory.fm/browse', 'show', { host: 'open.firstory.fm', scheme: 'https' }],
  ['https://example.firstory.cc/', 'show', { host: 'example.firstory.cc', scheme: 'https' }],
  [
    'https://example.firstory.cc/episodes/cmabcdefgh0123456789klmno',
    'show',
    { host: 'example.firstory.cc', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://firstory.cc/',
  'https://www.firstory.cc/',
  'https://a.example.firstory.cc/',
  'https://firstory.me/',
  'https://www.open.firstory.me/user/example',
  'https://example.com/user/example',
  'not-a-url',
]

describe('firstory', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = firstory.feeds.readUrl(value)

      expect(firstory.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://open.firstory.me/user/example'

      expect(firstory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feed.firstory.me/'

      expect(firstory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without a cuid', () => {
      const value = 'https://feed.firstory.me/rss/user'

      expect(firstory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a cuid outside /rss/user', () => {
      const value = 'https://feed.firstory.me/rss/ckabcdefgh0123456789klmno'

      expect(firstory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on a firstory.cc site', () => {
      const value = 'https://example.firstory.cc/rss/user/ckabcdefgh0123456789klmno'

      expect(firstory.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/user/ckabcdefgh0123456789klmno'

      expect(firstory.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { cuid: 'ckabcdefgh0123456789klmno' }
      const expected = 'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno'

      expect(firstory.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the show feed without a cuid', () => {
      const value = {}

      expect(firstory.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { cuid: 'ckabcdefgh0123456789klmno' }
      const expected: FeedEntry = {
        uri: 'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
        hint: { key: 'firstory:podcast' },
      }

      expect(firstory.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed on the feed host and on both open hosts', () => {
      const value = { cuid: 'ckabcdefgh0123456789klmno' }
      const expected: FeedSpellings = {
        uri: [
          'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
          'https://open.firstory.me/rss/user/ckabcdefgh0123456789klmno',
          'https://open.firstory.fm/rss/user/ckabcdefgh0123456789klmno',
        ],
        hint: { key: 'firstory:podcast' },
      }

      expect(firstory.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = firstory.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [firstory])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno'

      expect(getMainFeedUrl(value, [firstory])).toBe(value)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://open.firstory.me/user/example'

      expect(getMainFeedUrl(value, [firstory])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = firstory.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(firstory.pages.readUrl(value)).toBeUndefined()
    })
  })
})
