import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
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
  ['http://togetter.com/rss/id/alice_blue', 'http://posfie.com/@alice_blue/rss'],
  ['http://posfie.com/@example/rss', 'http://posfie.com/@example/rss'],
  ['http://togetter.com/rss/recent', 'http://togetter.com/rss/recent'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.togetter.com/rss/id/alice_blue', 'https://posfie.com/@alice_blue/rss'],
  ['https://www.togetter.com/rss/hot', 'https://togetter.com/rss/hot'],
  ['http://www.togetter.com/rss/news', 'http://togetter.com/rss/news'],
]

const feedLeftAloneUrls = [
  'https://togetter.com/id/alice_blue',
  'https://example.com/rss/id/alice_blue',
]

describe('togetter', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(togetter, [value, expected], false)
    })

    it('should return undefined for a curator page', () => {
      const value = 'https://togetter.com/id/alice_blue'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a curator page on posfie.com', () => {
      const value = 'https://posfie.com/@example'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a summary page', () => {
      const value = 'https://togetter.com/li/123456'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name the site does not serve', () => {
      const value = 'https://togetter.com/rss/other'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posfie.com feed path without the @', () => {
      const value = 'https://posfie.com/example/rss'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posfie.com curator path on togetter.com', () => {
      const value = 'https://togetter.com/@example/rss'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the recent feed path on posfie.com', () => {
      const value = 'https://posfie.com/rss/recent'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss/id/alice_blue'

      expect(togetter.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(togetter, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed', () => {
      const expected = 'https://togetter.com/rss/news'

      expect(togetter.getFeedUrl('news')).toBe(expected)
    })

    it('should build the popular feed', () => {
      const expected = 'https://togetter.com/rss/hot'

      expect(togetter.getFeedUrl('hot')).toBe(expected)
    })

    it('should build the recent feed', () => {
      const expected = 'https://togetter.com/rss/recent'

      expect(togetter.getFeedUrl('recent')).toBe(expected)
    })

    it('should build the feed of a curator on posfie.com', () => {
      const value = { username: 'alice_blue' }
      const expected = 'https://posfie.com/@alice_blue/rss'

      expect(togetter.getFeedUrl('curator', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the curator feed on posfie.com and on togetter.com', () => {
      const value = { username: 'alice_blue' }
      const expected: FeedSpellings = {
        uri: ['https://posfie.com/@alice_blue/rss', 'https://togetter.com/rss/id/alice_blue'],
        hint: { key: 'togetter:curator' },
      }

      expect(togetter.getFeedSpellings('curator', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(togetter, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(togetter.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(togetter, [value, expected], true)
      })
    })
  })
})
