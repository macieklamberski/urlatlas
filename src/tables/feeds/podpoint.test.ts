import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { podpoint } from './podpoint.js'

type PodpointKey = Parameters<typeof podpoint.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://podpoint.com/feed/8923', { key: 'podpoint:podcast' }],
  ['https://media.podpoint.com/feed/8923', { key: 'podpoint:podcast' }],
  ['https://podpoint.com/feed/10729/audio', { key: 'podpoint:podcast' }],
  ['https://podpoint.com/index.php/feed/8923', { key: 'podpoint:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://podpoint.com/feed/8923/', { key: 'podpoint:podcast' }],
  ['https://www.podpoint.com/feed/8923', { key: 'podpoint:podcast' }],
]

const unclaimedUrls = [
  'https://podpoint.com/faith-in-five',
  'https://podpoint.com/faith-in-five/posts.rss',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://media.podpoint.com/feed/8923', 'https://podpoint.com/feed/8923'],
  ['https://podpoint.com/feed/10729/audio', 'https://podpoint.com/feed/10729'],
  ['https://podpoint.com/index.php/feed/8923', 'https://podpoint.com/feed/8923'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.podpoint.com/feed/8923', 'https://podpoint.com/feed/8923'],
]

const feedBuildCases: Array<[PodpointKey, UrlValues, string]> = [
  ['podcast', { podcastId: '8923' }, 'https://podpoint.com/feed/8923'],
]

describe('podpoint', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podpoint, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(podpoint.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(podpoint, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(podpoint, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(podpoint, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(podpoint.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
