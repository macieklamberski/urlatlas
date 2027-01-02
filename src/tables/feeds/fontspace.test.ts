import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { fontspace } from './fontspace.js'

type FontspaceKey = Parameters<typeof fontspace.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.fontspace.com/baka/~rss', { key: 'fontspace:designer' }],
  ['https://www.fontspace.com/rss', { key: 'fontspace:latest' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://fontspace.com/Ray-Larabie/~rss/', 'https://www.fontspace.com/ray-larabie/~rss'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://www.fontspace.com/baka',
  'https://www.fontspace.com/category/rss',
]

const feedBuildCases: Array<[FontspaceKey, UrlValues, string]> = [
  ['designer', { designer: 'baka' }, 'https://www.fontspace.com/baka/~rss'],
  ['latest', {}, 'https://www.fontspace.com/rss'],
]

describe('fontspace', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(fontspace, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(fontspace.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(fontspace, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(fontspace.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
