import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { radiotalk } from './radiotalk.js'

type RadiotalkKey = Parameters<typeof radiotalk.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://radiotalk.jp/rss/a78e9630c964c490', { key: 'radiotalk:program' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.radiotalk.jp/rss/a78e9630c964c490', { key: 'radiotalk:program' }],
  ['https://radiotalk.jp/rss/a78e9630c964c490/', { key: 'radiotalk:program' }],
  ['https://radiotalk.jp/rss/A78E9630C964C490', { key: 'radiotalk:program' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.radiotalk.jp/rss/a78e9630c964c490', 'https://radiotalk.jp/rss/a78e9630c964c490'],
  ['https://radiotalk.jp/rss/a78e9630c964c490/', 'https://radiotalk.jp/rss/a78e9630c964c490'],
  ['https://radiotalk.jp/rss/A78E9630C964C490', 'https://radiotalk.jp/rss/a78e9630c964c490'],
]

const feedBuildCases: Array<[RadiotalkKey, UrlValues, string]> = [
  ['program', { programHash: 'a78e9630c964c490' }, 'https://radiotalk.jp/rss/a78e9630c964c490'],
]

describe('radiotalk', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(radiotalk, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(radiotalk, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(radiotalk, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(radiotalk.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
