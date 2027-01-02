import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { logosSermons } from './logosSermons.js'

type LogosSermonsKey = Parameters<typeof logosSermons.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://sermons.logos.com/api/channels/2615641/feed', { key: 'logos-sermons:channel' }],
  ['https://sermons.faithlife.com/api/channels/2615641/feed', { key: 'logos-sermons:channel' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://sermons.logos.com/api/channels/2615641/feed/', { key: 'logos-sermons:channel' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://sermons.faithlife.com/api/channels/2615641/feed',
    'https://sermons.logos.com/api/channels/2615641/feed',
  ],
  [
    'https://sermons.logos.com/api/channels/2615641/feed?next=2/100',
    'https://sermons.logos.com/api/channels/2615641/feed',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://sermons.logos.com/api/channels/2615641/feed/?series=Hope',
    'https://sermons.logos.com/api/channels/2615641/feed',
  ],
]

const feedBuildCases: Array<[LogosSermonsKey, UrlValues, string]> = [
  ['channel', { channelId: '2615641' }, 'https://sermons.logos.com/api/channels/2615641/feed'],
]

describe('logos-sermons', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(logosSermons, [value, expected], false)
    })

    it('should return undefined for a channel with no number', () => {
      const value = 'https://sermons.logos.com/api/channels/fbcmin/feed'

      expect(logosSermons.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(logosSermons, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(logosSermons, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(logosSermons, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(logosSermons.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
