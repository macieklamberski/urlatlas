import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { newsblur } from './newsblur.js'

type NewsblurKey = Parameters<typeof newsblur.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.newsblur.com/social/rss/13/samuel', { key: 'newsblur:shared-stories' }],
  ['https://samuel.newsblur.com/social/rss/13/samuel', { key: 'newsblur:shared-stories' }],
  ['https://samuel.newsblur.com/feed', { key: 'newsblur:shared-stories' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://newsblur.com/social/rss/13/samuel', { key: 'newsblur:shared-stories' }],
  ['https://www.newsblur.com/social/rss/13/samuel/', { key: 'newsblur:shared-stories' }],
]

const unclaimedUrls = [
  'https://samuel.newsblur.com/',
  'https://www.newsblur.com/social/13/samuel',
  'https://www.newsblur.com/social/rss/13',
  'https://www.newsblur.com/site/13/example',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://samuel.newsblur.com/social/rss/13/samuel',
    'https://www.newsblur.com/social/rss/13/samuel',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://newsblur.com/social/rss/13/samuel', 'https://www.newsblur.com/social/rss/13/samuel'],
]

const feedBuildCases: Array<[NewsblurKey, UrlValues, string]> = [
  [
    'shared-stories',
    { userId: '13', username: 'samuel' },
    'https://www.newsblur.com/social/rss/13/samuel',
  ],
  ['shared-stories', { username: 'samuel' }, 'https://samuel.newsblur.com/feed'],
]

describe('newsblur', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(newsblur, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(newsblur.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(newsblur, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(newsblur, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(newsblur, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(newsblur.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
