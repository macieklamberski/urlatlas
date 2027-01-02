import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { rgbstock } from './rgbstock.js'

type RgbstockKey = Parameters<typeof rgbstock.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.rgbstock.com/rss/lusi', { key: 'rgbstock:user' }],
  ['https://www.rgbstock.fr/rss/lusi', { key: 'rgbstock:user' }],
  ['https://www.rgbstock.com.br/rss/lusi', { key: 'rgbstock:user' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.rgbstock.fr/rss/lusi', 'https://www.rgbstock.com/rss/lusi'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.rgbstock.com/rss/lusi/', 'https://www.rgbstock.com/rss/lusi'],
  ['https://rgbstock.com/rss/lusi', 'https://www.rgbstock.com/rss/lusi'],
  ['https://www.rgbstock.com/rss/Lusi', 'https://www.rgbstock.com/rss/lusi'],
]

const feedBuildCases: Array<[RgbstockKey, UrlValues, string]> = [
  ['user', { user: 'lusi' }, 'https://www.rgbstock.com/rss/lusi'],
]

describe('rgbstock', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(rgbstock, [value, expected], false)
    })

    it('should return undefined for the page of a user', () => {
      const value = 'https://www.rgbstock.com/user/lusi'

      expect(rgbstock.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feeds page', () => {
      const value = 'https://www.rgbstock.com/rss'

      expect(rgbstock.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(rgbstock, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(rgbstock, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(rgbstock.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
