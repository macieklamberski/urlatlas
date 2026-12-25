import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { buzzsprout } from './buzzsprout.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['http://rss.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['https://feeds.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['https://buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://rss.buzzsprout.com/12345.rss', 'http://rss.buzzsprout.com/12345.rss'],
  ['https://feeds.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
  ['https://buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
]

describe('buzzsprout', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(buzzsprout, [value, expected], false)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.buzzsprout.com/12345'

      expect(buzzsprout.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id without .rss on the feed host', () => {
      const value = 'https://rss.buzzsprout.com/12345'

      expect(buzzsprout.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an .rss path below a podcast id', () => {
      const value = 'https://rss.buzzsprout.com/12345/episodes.rss'

      expect(buzzsprout.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the podcast id', () => {
      const value = 'https://rss.buzzsprout.com/my-show.rss'

      expect(buzzsprout.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://rss.buzzsprout.com/'

      expect(buzzsprout.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/12345.rss'

      expect(buzzsprout.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(buzzsprout, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { podcastId: '12345' }
      const expected = 'https://rss.buzzsprout.com/12345.rss'

      expect(buzzsprout.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a word in place of the podcast id', () => {
      const value = { podcastId: 'my-show' }

      expect(buzzsprout.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a podcast with its hint', () => {
      const value = { podcastId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://rss.buzzsprout.com/12345.rss',
        hint: { key: 'buzzsprout:podcast' },
      }

      expect(buzzsprout.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on the rss, the feeds and the apex host', () => {
      const value = { podcastId: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://rss.buzzsprout.com/12345.rss',
          'https://feeds.buzzsprout.com/12345.rss',
          'https://buzzsprout.com/12345.rss',
        ],
        hint: { key: 'buzzsprout:podcast' },
      }

      expect(buzzsprout.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(buzzsprout, [value, expected], false)
    })

    it('should return undefined for a word in place of the podcast id', () => {
      const value = 'https://feeds.buzzsprout.com/my-show.rss'

      expect(buzzsprout.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.buzzsprout.com/12345'

      expect(buzzsprout.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(buzzsprout, [value, expected], true)
      })
    })
  })
})
