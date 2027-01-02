import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { prestocast } from './prestocast.js'

type PrestocastKey = Parameters<typeof prestocast.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://prestocast.com/borjagiron/feed', { key: 'prestocast:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://prestocast.com/BorjaGiron/feed', { key: 'prestocast:podcast' }],
  ['https://prestocast.com/borjagiron/feed/', { key: 'prestocast:podcast' }],
  ['https://www.prestocast.com/borjagiron/feed', { key: 'prestocast:podcast' }],
]

const unclaimedUrls = [
  'https://prestocast.com/borjagiron',
  'https://prestocast.com/borjagiron/person/feed',
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://prestocast.com/BorjaGiron/feed', 'https://prestocast.com/borjagiron/feed'],
  ['https://prestocast.com/borjagiron/feed/', 'https://prestocast.com/borjagiron/feed'],
]

const feedBuildCases: Array<[PrestocastKey, UrlValues, string]> = [
  ['podcast', { username: 'borjagiron' }, 'https://prestocast.com/borjagiron/feed'],
]

describe('prestocast', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(prestocast, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(prestocast.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(prestocast, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(prestocast, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(prestocast.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
