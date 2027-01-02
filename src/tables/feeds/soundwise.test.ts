import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { soundwise } from './soundwise.js'

type SoundwiseKey = Parameters<typeof soundwise.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://app.mysoundwise.com/rss/1508293913676s', { key: 'soundwise:soundcast' }],
  ['https://mysoundwise.com/rss/1508293913676s', { key: 'soundwise:soundcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://mysoundwise.com/rss/1508293913676s', 'https://app.mysoundwise.com/rss/1508293913676s'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://mysoundwise.com/rss/1508293913676s/', 'https://app.mysoundwise.com/rss/1508293913676s'],
  [
    'https://www.mysoundwise.com/rss/1508293913676s',
    'https://app.mysoundwise.com/rss/1508293913676s',
  ],
]

const feedBuildCases: Array<[SoundwiseKey, UrlValues, string]> = [
  [
    'soundcast',
    { soundcastId: '1508293913676s' },
    'https://app.mysoundwise.com/rss/1508293913676s',
  ],
]

describe('soundwise', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(soundwise, [value, expected], false)
    })

    it('should return undefined for the page of a soundcast', () => {
      const value = 'https://mysoundwise.com/soundcasts/1508293913676s'

      expect(soundwise.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(soundwise, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(soundwise, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(soundwise.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
