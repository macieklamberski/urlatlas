import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase } from './cases.js'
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

describe('firstory', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(firstory.feeds.getFeedHint(value)).toEqual(expected)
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

      expect(firstory.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should return undefined for the show feed without a cuid', () => {
      const value = {}

      expect(firstory.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { cuid: 'ckabcdefgh0123456789klmno' }
      const expected: FeedEntry = {
        uri: 'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
        hint: { key: 'firstory:podcast' },
      }

      expect(firstory.feeds.getFeedEntry('podcast', value)).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed on the feed host and on both open hosts', () => {
      const value = { cuid: 'ckabcdefgh0123456789klmno' }
      const expected: FeedEntry = {
        uri: [
          'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno',
          'https://open.firstory.me/rss/user/ckabcdefgh0123456789klmno',
          'https://open.firstory.fm/rss/user/ckabcdefgh0123456789klmno',
        ],
        hint: { key: 'firstory:podcast' },
      }

      expect(firstory.feeds.getFeedSpellings('podcast', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [firstory])).toBe(expected)
    })

    it('should return undefined for a show feed already on its main URL', () => {
      const value = 'https://feed.firstory.me/rss/user/ckabcdefgh0123456789klmno'

      expect(getMainFeedUrl(value, [firstory])).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://open.firstory.me/user/example'

      expect(getMainFeedUrl(value, [firstory])).toBeUndefined()
    })
  })
})
