import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { podSpace } from './podSpace.js'

type PodSpaceKey = Parameters<typeof podSpace.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.pod.space/dagenstech', { key: 'pod-space:show' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.pod.space/dagenstech/', { key: 'pod-space:show' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feed.pod.space/dagenstech', 'http://feed.pod.space/dagenstech'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feed.pod.space/dagenstech/', 'https://feed.pod.space/dagenstech'],
]

const feedBuildCases: Array<[PodSpaceKey, UrlValues, string]> = [
  ['show', { show: 'dagenstech' }, 'https://feed.pod.space/dagenstech'],
]

describe('pod-space', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podSpace, [value, expected], false)
    })

    it('should return undefined for the page of a show', () => {
      const value = 'https://play.pod.space/dagenstech'

      expect(podSpace.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(podSpace, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(podSpace, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(podSpace, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(podSpace.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
