import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { bonusLevel } from './bonusLevel.js'

type BonusLevelKey = Parameters<typeof bonusLevel.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bonuslevel.org/feed/levels_4.html', { key: 'bonus-level:levels' }],
  ['https://bonuslevel.org/feed/', { key: 'bonus-level:updates' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://bonuslevel.org/feed', { key: 'bonus-level:updates' }],
  ['https://www.bonuslevel.org/feed/levels_4.html', { key: 'bonus-level:levels' }],
]

const unclaimedUrls = [
  'https://bonuslevel.org/games/game_blockoban_4.html',
  'https://bonuslevel.org/blog/',
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://bonuslevel.org/feed', 'https://bonuslevel.org/feed/'],
]

const feedBuildCases: Array<[BonusLevelKey, UrlValues, string]> = [
  ['levels', { gameId: '4' }, 'https://bonuslevel.org/feed/levels_4.html'],
  ['updates', {}, 'https://bonuslevel.org/feed/'],
]

describe('bonusLevel', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bonusLevel, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(bonusLevel.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(bonusLevel, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(bonusLevel, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(bonusLevel.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
