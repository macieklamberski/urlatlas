import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { goodreads } from './goodreads.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.goodreads.com/review/list_rss/12345', { key: 'goodreads:reviews' }],
  ['https://www.goodreads.com/review/list_rss/12345?page=6', { key: 'goodreads:reviews' }],
  [
    'https://www.goodreads.com/review/list_rss/12345?shelf=currently-reading',
    { key: 'goodreads:shelf' },
  ],
  ['https://www.goodreads.com/review/list_rss/12345?shelf=read', { key: 'goodreads:shelf' }],
  [
    'https://www.goodreads.com/review/list_rss/12345?page=1&shelf=%23ALL%23',
    { key: 'goodreads:shelf' },
  ],
  ['https://www.goodreads.com/user/updates_rss/12345', { key: 'goodreads:updates' }],
  ['https://www.goodreads.com/user/updates_rss/12345?v=as', { key: 'goodreads:updates' }],
  [
    'https://www.goodreads.com/review/list_rss/12345?key=abc123&shelf=read',
    { key: 'goodreads:shelf' },
  ],
  [
    'https://www.goodreads.com/review/list_rss/12345?shelf=read&key=abc123',
    { key: 'goodreads:shelf' },
  ],
  ['https://www.goodreads.com/review/list_rss/12345?key=abc123', { key: 'goodreads:reviews' }],
  ['https://www.goodreads.com/user/updates_rss/12345?key=abc123', { key: 'goodreads:updates' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://goodreads.com/review/list_rss/12345', { key: 'goodreads:reviews' }],
  ['https://goodreads.com/review/list_rss/12345', { key: 'goodreads:reviews' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.goodreads.com/user/updates_rss/12345',
    'http://www.goodreads.com/user/updates_rss/12345',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://goodreads.com/review/list_rss/12345', 'http://www.goodreads.com/review/list_rss/12345'],
  [
    'https://goodreads.com/review/list_rss/12345',
    'https://www.goodreads.com/review/list_rss/12345',
  ],
]

const feedMainUrls = ['https://www.goodreads.com/review/list_rss/12345?shelf=read']

const feedLeftAloneUrls = [
  'http://goodreads.com/review/list/1-alice-smith',
  'https://example.com/review/list_rss/12345',
]

describe('goodreads', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(goodreads, [value, expected], false)
    })

    it('should return undefined for a review list page', () => {
      const value = 'https://www.goodreads.com/review/list/1-alice-smith'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.goodreads.com/user/show/1-alice-smith'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a quotes feed', () => {
      const value = 'https://www.goodreads.com/quotes/list_rss/12345-alice'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review list feed path without a user id', () => {
      const value = 'https://www.goodreads.com/review/list_rss'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below an updates feed', () => {
      const value = 'https://www.goodreads.com/user/updates_rss/12345/extra'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review list feed path on another subdomain', () => {
      const value = 'https://help.goodreads.com/review/list_rss/12345'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a review list feed path on another host', () => {
      const value = 'https://example.com/review/list_rss/12345'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(goodreads.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(goodreads, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a shelf', () => {
      const value = {
        userId: '12345',
        shelf: 'read',
      }
      const expected = 'https://www.goodreads.com/review/list_rss/12345?shelf=read'

      expect(goodreads.getFeedUrl('shelf', { values: value })).toBe(expected)
    })

    it('should build the reviews feed of a user', () => {
      const value = { userId: '12345' }
      const expected = 'https://www.goodreads.com/review/list_rss/12345'

      expect(goodreads.getFeedUrl('reviews', { values: value })).toBe(expected)
    })

    it('should build the updates feed of a user', () => {
      const value = { userId: '12345' }
      const expected = 'https://www.goodreads.com/user/updates_rss/12345'

      expect(goodreads.getFeedUrl('updates', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a shelf with its hint', () => {
      const value = {
        userId: '12345',
        shelf: 'read',
      }
      const expected: FeedEntry = {
        uri: 'https://www.goodreads.com/review/list_rss/12345?shelf=read',
        hint: { key: 'goodreads:shelf' },
      }

      expect(goodreads.getFeedEntry('shelf', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(goodreads, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(goodreads, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(goodreads.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(goodreads, [value, expected], true)
      })
    })
  })
})
