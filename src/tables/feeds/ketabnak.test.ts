import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { ketabnak } from './ketabnak.js'

type KetabnakKey = Parameters<typeof ketabnak.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.ketabnak.com/rss?subcat=1019', { key: 'ketabnak:category' }],
  ['https://www.ketabnak.com/rss/index.php?subcat=1019', { key: 'ketabnak:category' }],
  ['https://www.ketabnak.com/rss', { key: 'ketabnak:books' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.ketabnak.com/rss/?subcat=1019', { key: 'ketabnak:category' }],
  ['https://ketabnak.com/rss?subcat=1019', { key: 'ketabnak:category' }],
]

const unclaimedUrls = ['https://www.ketabnak.com/cat/1019']

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.ketabnak.com/rss/index.php?subcat=1019',
    'https://www.ketabnak.com/rss?subcat=1019',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.ketabnak.com/rss/?subcat=1019', 'https://www.ketabnak.com/rss?subcat=1019'],
  ['https://ketabnak.com/rss?subcat=1019', 'https://www.ketabnak.com/rss?subcat=1019'],
]

const feedBuildCases: Array<[KetabnakKey, UrlValues, string]> = [
  ['category', { categoryId: '1019' }, 'https://www.ketabnak.com/rss?subcat=1019'],
  ['books', {}, 'https://www.ketabnak.com/rss'],
]

describe('ketabnak', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ketabnak, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(ketabnak.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(ketabnak, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(ketabnak, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(ketabnak, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(ketabnak.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
