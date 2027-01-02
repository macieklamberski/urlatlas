import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { theOldReader } from './theOldReader.js'

type TheOldReaderKey = Parameters<typeof theOldReader.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://theoldreader.com/profile/JpEncausse.rss', { key: 'the-old-reader:profile' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://theoldreader.com/profile/JpEncausse.rss/',
    'https://theoldreader.com/profile/JpEncausse.rss',
  ],
]

const feedBuildCases: Array<[TheOldReaderKey, UrlValues, string]> = [
  ['profile', { userId: 'JpEncausse' }, 'https://theoldreader.com/profile/JpEncausse.rss'],
]

describe('theOldReader', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(theOldReader, [value, expected], false)
    })

    it('should return undefined for the page of a user', () => {
      const value = 'https://theoldreader.com/profile/JpEncausse'

      expect(theOldReader.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(theOldReader, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(theOldReader.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
