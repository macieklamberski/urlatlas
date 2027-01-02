import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { blurayDisc } from './blurayDisc.js'

type BlurayDiscKey = Parameters<typeof blurayDisc.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bluray-disc.de/rss.php?type=blog&uid=10361', { key: 'bluray-disc:blog' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.bluray-disc.de/rss.php?type=blog&uid=10361',
    'https://bluray-disc.de/rss.php?type=blog&uid=10361',
  ],
]

const feedLeftAloneUrls: Array<string> = [
  'https://bluray-disc.de/blulife/blog/charlys-tante',
  'https://bluray-disc.de/rss.php?type=blu-ray-news',
]

const feedBuildCases: Array<[BlurayDiscKey, UrlValues, string]> = [
  ['blog', { userId: '10361' }, 'https://bluray-disc.de/rss.php?type=blog&uid=10361'],
]

describe('blurayDisc', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(blurayDisc, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(blurayDisc.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(blurayDisc, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(blurayDisc.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
