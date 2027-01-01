import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { pubDev } from './pubDev.js'

type PubDevKey = Parameters<typeof pubDev.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://pub.dev/api/packages/http/feed.atom', { key: 'pub-dev:package' }],
  ['https://pub.dartlang.org/api/packages/http/feed.atom', { key: 'pub-dev:package' }],
  ['https://pub.dev/feed.atom', { key: 'pub-dev:packages' }],
  ['https://pub.dartlang.org/feed.atom', { key: 'pub-dev:packages' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://pub.dev/api/packages/http/feed.atom/', { key: 'pub-dev:package' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://pub.dartlang.org/api/packages/http/feed.atom',
    'https://pub.dev/api/packages/http/feed.atom',
  ],
  ['https://pub.dartlang.org/feed.atom', 'https://pub.dev/feed.atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://pub.dev/feed.atom/', 'https://pub.dev/feed.atom'],
]

const feedBuildCases: Array<[PubDevKey, UrlValues, string]> = [
  ['package', { package: 'http' }, 'https://pub.dev/api/packages/http/feed.atom'],
  ['packages', {}, 'https://pub.dev/feed.atom'],
]

describe('pub-dev', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(pubDev, [value, expected], false)
    })

    it('should return undefined for the feed path of a publisher', () => {
      const value = 'https://pub.dev/publishers/dart.dev/feed.atom'

      expect(pubDev.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(pubDev, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(pubDev, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(pubDev, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(pubDev.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
