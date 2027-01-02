import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { audiomack } from './audiomack.js'

type AudiomackKey = Parameters<typeof audiomack.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://audiomack.com/rss/neverglowmusic/podcast.rss', { key: 'audiomack:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.audiomack.com/rss/neverglowmusic/podcast.rss', { key: 'audiomack:podcast' }],
  ['https://audiomack.com/rss/neverglowmusic/podcast.rss/', { key: 'audiomack:podcast' }],
]

const unclaimedUrls = [
  'https://audiomack.com/neverglowmusic',
  'https://audiomack.com/artist/neverglowmusic/feed',
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://audiomack.com/rss/NeverGlowMusic/podcast.rss',
    'https://audiomack.com/rss/neverglowmusic/podcast.rss',
  ],
]

const feedBuildCases: Array<[AudiomackKey, UrlValues, string]> = [
  ['podcast', { artist: 'neverglowmusic' }, 'https://audiomack.com/rss/neverglowmusic/podcast.rss'],
]

describe('audiomack', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(audiomack, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(audiomack.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(audiomack, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(audiomack, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(audiomack.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
