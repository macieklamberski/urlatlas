import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { zencast } from './zencast.js'

type ZencastKey = Parameters<typeof zencast.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://media.zencast.fm/skjaer-i-sjoeen/rss', { key: 'zencast:podcast' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://media.zencast.fm/Scaling-X/rss/', 'https://media.zencast.fm/scaling-x/rss'],
]

const feedBuildCases: Array<[ZencastKey, UrlValues, string]> = [
  ['podcast', { slug: 'skjaer-i-sjoeen' }, 'https://media.zencast.fm/skjaer-i-sjoeen/rss'],
]

describe('zencast', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(zencast, [value, expected], false)
    })

    it('should return undefined for the page of a podcast', () => {
      const value = 'https://skjaer-i-sjoeen.zencast.website/'

      expect(zencast.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(zencast, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(zencast.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
