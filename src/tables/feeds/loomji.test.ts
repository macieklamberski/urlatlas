import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { loomji } from './loomji.js'

type LoomjiKey = Parameters<typeof loomji.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.loomji.fr/rss/?code_insee=33063', { key: 'loomji:commune' }],
  ['https://www.loomji.fr/rss/?code_dep=33', { key: 'loomji:department' }],
  ['https://www.loomji.fr/rss?code_dep=33', { key: 'loomji:department' }],
  ['https://www.loomji.fr/rss/?region=bretagne', { key: 'loomji:region' }],
  ['https://www.loomji.fr/rss?region=bretagne', { key: 'loomji:region' }],
  ['https://www.loomji.fr/rss/', { key: 'loomji:site' }],
  ['https://www.loomji.fr/rss', { key: 'loomji:site' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.loomji.fr/rss?code_insee=2B072', { key: 'loomji:commune' }],
  ['https://loomji.fr/rss/?code_insee=33063', { key: 'loomji:commune' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.loomji.fr/rss/?code_insee=2b072', 'https://www.loomji.fr/rss/?code_insee=2b072'],
  ['https://www.loomji.fr/rss?code_dep=33', 'https://www.loomji.fr/rss/?code_dep=33'],
  ['https://www.loomji.fr/rss?region=bretagne', 'https://www.loomji.fr/rss/?region=bretagne'],
  ['https://www.loomji.fr/rss', 'https://www.loomji.fr/rss/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.loomji.fr/rss?code_insee=2B072', 'https://www.loomji.fr/rss/?code_insee=2b072'],
  ['https://www.loomji.fr/rss/?code_dep=2B', 'https://www.loomji.fr/rss/?code_dep=2b'],
  ['http://loomji.fr/rss/?code_insee=33063', 'http://www.loomji.fr/rss/?code_insee=33063'],
]

const feedBuildCases: Array<[LoomjiKey, UrlValues, string]> = [
  ['commune', { communeId: '33063' }, 'https://www.loomji.fr/rss/?code_insee=33063'],
  ['commune', { communeId: '2B072' }, 'https://www.loomji.fr/rss/?code_insee=2b072'],
  ['department', { departmentId: '33' }, 'https://www.loomji.fr/rss/?code_dep=33'],
  ['region', { region: 'bretagne' }, 'https://www.loomji.fr/rss/?region=bretagne'],
  ['site', {}, 'https://www.loomji.fr/rss/'],
]

describe('loomji', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(loomji, [value, expected], false)
    })

    it('should return undefined for the page of a commune', () => {
      const value = 'https://www.loomji.fr/bordeaux-33063/'

      expect(loomji.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a commune with no code', () => {
      const value = 'https://www.loomji.fr/rss/?code_insee=bordeaux'

      expect(loomji.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(loomji, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(loomji, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(loomji, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(loomji.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
