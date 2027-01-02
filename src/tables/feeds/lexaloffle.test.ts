import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { lexaloffle } from './lexaloffle.js'

type LexaloffleKey = Parameters<typeof lexaloffle.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.lexaloffle.com/bbs/feed.php?uid=1', { key: 'lexaloffle:user' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://lexaloffle.com/bbs/feed.php?uid=1', { key: 'lexaloffle:user' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://lexaloffle.com/bbs/feed.php?uid=1', 'https://www.lexaloffle.com/bbs/feed.php?uid=1'],
]

const feedBuildCases: Array<[LexaloffleKey, UrlValues, string]> = [
  ['user', { userId: '1' }, 'https://www.lexaloffle.com/bbs/feed.php?uid=1'],
]

describe('lexaloffle', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(lexaloffle, [value, expected], false)
    })

    it('should return undefined for the feed path with no user', () => {
      const value = 'https://www.lexaloffle.com/bbs/feed.php'

      expect(lexaloffle.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(lexaloffle, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(lexaloffle, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(lexaloffle.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
