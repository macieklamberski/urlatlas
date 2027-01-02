import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { podster } from './podster.js'

type PodsterKey = Parameters<typeof podster.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://podster.fm/rss.xml?pid=101', { key: 'podster:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.podster.fm/rss.xml?pid=101', { key: 'podster:podcast' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.podster.fm/rss.xml?pid=101', 'https://podster.fm/rss.xml?pid=101'],
]

const feedBuildCases: Array<[PodsterKey, UrlValues, string]> = [
  ['podcast', { podcastId: '101' }, 'https://podster.fm/rss.xml?pid=101'],
]

describe('podster', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podster, [value, expected], false)
    })

    it('should return undefined for the feed path with no podcast', () => {
      const value = 'https://podster.fm/rss.xml'

      expect(podster.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(podster, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(podster, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(podster.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
