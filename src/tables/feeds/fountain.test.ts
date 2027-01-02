import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { fountain } from './fountain.js'

type FountainKey = Parameters<typeof fountain.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.fountain.fm/ylgvsFf522XXRkr3hiMw', { key: 'fountain:podcast' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://feeds.fountain.fm/ylgvsFf522XXRkr3hiMw/',
    'https://feeds.fountain.fm/ylgvsFf522XXRkr3hiMw',
  ],
]

const feedBuildCases: Array<[FountainKey, UrlValues, string]> = [
  [
    'podcast',
    { podcastId: 'ylgvsFf522XXRkr3hiMw' },
    'https://feeds.fountain.fm/ylgvsFf522XXRkr3hiMw',
  ],
]

describe('fountain', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(fountain, [value, expected], false)
    })

    it('should return undefined for the page of a show', () => {
      const value = 'https://fountain.fm/show/VSvwKNDt7TSAu5dlv9Gf'

      expect(fountain.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(fountain, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(fountain.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
