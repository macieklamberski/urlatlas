import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { piperka } from './piperka.js'

type PiperkaKey = Parameters<typeof piperka.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://piperka.net/s/rss/4445', { key: 'piperka:comic' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://piperka.net/s/rss/4445/', { key: 'piperka:comic' }],
  ['https://www.piperka.net/s/rss/4445', { key: 'piperka:comic' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://piperka.net/s/rss/4445', 'http://piperka.net/s/rss/4445'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://piperka.net/s/rss/4445/', 'https://piperka.net/s/rss/4445'],
  ['https://www.piperka.net/s/rss/4445', 'https://piperka.net/s/rss/4445'],
]

const feedBuildCases: Array<[PiperkaKey, UrlValues, string]> = [
  ['comic', { comicId: '4445' }, 'https://piperka.net/s/rss/4445'],
]

describe('piperka', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(piperka, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(piperka, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(piperka, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(piperka, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(piperka.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
