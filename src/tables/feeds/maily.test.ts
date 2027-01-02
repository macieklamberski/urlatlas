import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { maily } from './maily.js'

type MailyKey = Parameters<typeof maily.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://maily.so/tangtang/feed', { key: 'maily:posts' }],
  ['https://maily.so/bob.news/feed', { key: 'maily:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://maily.so/tangtang/feed/', { key: 'maily:posts' }],
  ['https://www.maily.so/tangtang/feed', { key: 'maily:posts' }],
]

const unclaimedUrls = ['https://maily.so/tangtang', 'https://maily.so/feed']

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://maily.so/TangTang/feed', 'https://maily.so/tangtang/feed'],
]

const feedBuildCases: Array<[MailyKey, UrlValues, string]> = [
  ['posts', { newsletter: 'tangtang' }, 'https://maily.so/tangtang/feed'],
]

describe('maily', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(maily, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(maily.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(maily, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(maily, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(maily.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
