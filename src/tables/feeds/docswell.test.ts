import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { docswell } from './docswell.js'

type DocswellKey = Parameters<typeof docswell.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.docswell.com/user/kota/feed', { key: 'docswell:user' }],
  ['https://www.docswell.com/feed/latest', { key: 'docswell:latest' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://docswell.com/user/KOTA/feed/', 'https://www.docswell.com/user/kota/feed'],
  ['https://docswell.com/feed/latest', 'https://www.docswell.com/feed/latest'],
]

const feedBuildCases: Array<[DocswellKey, UrlValues, string]> = [
  ['user', { user: 'kota' }, 'https://www.docswell.com/user/kota/feed'],
  ['latest', {}, 'https://www.docswell.com/feed/latest'],
]

describe('docswell', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(docswell, [value, expected], false)
    })

    it('should return undefined for the page of a user', () => {
      const value = 'https://www.docswell.com/user/kota'

      expect(docswell.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(docswell, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(docswell.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
