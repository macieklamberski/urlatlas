import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { freelists } from './freelists.js'

type FreelistsKey = Parameters<typeof freelists.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.freelists.org/feed/haiku', { key: 'freelists:list' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://freelists.org/feed/haiku', { key: 'freelists:list' }],
  ['https://www.freelists.org/feed/haiku/', { key: 'freelists:list' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.freelists.org/feed/haiku', 'http://www.freelists.org/feed/haiku'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://freelists.org/feed/haiku', 'https://www.freelists.org/feed/haiku'],
  ['https://www.freelists.org/feed/haiku/', 'https://www.freelists.org/feed/haiku'],
]

const feedBuildCases: Array<[FreelistsKey, UrlValues, string]> = [
  ['list', { list: 'haiku' }, 'https://www.freelists.org/feed/haiku'],
]

describe('freelists', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(freelists, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(freelists, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(freelists, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(freelists, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(freelists.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
