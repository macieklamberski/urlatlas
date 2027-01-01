import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { meneame } from './meneame.js'

type MeneameKey = Parameters<typeof meneame.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.meneame.net/rss', { key: 'meneame:posts' }],
  ['https://www.meneame.net/comments_rss', { key: 'meneame:comments' }],
  ['https://www.meneame.net/comments_rss?id=4248219', { key: 'meneame:story-comments' }],
  ['https://www.meneame.net/m/tecnologia/rss', { key: 'meneame:community' }],
  ['https://www.meneame.net/m/tecnologia/comments_rss', { key: 'meneame:community-comments' }],
  [
    'https://www.meneame.net/m/tecnologia/comments_rss?id=4248219',
    { key: 'meneame:story-comments' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://meneame.net/m/tecnologia/rss', { key: 'meneame:community' }],
  ['https://www.meneame.net/m/tecnologia/rss/', { key: 'meneame:community' }],
  ['https://www.meneame.net/comments_rss/?id=4248219', { key: 'meneame:story-comments' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.meneame.net/m/tecnologia/rss?status=queued',
    'https://www.meneame.net/m/tecnologia/rss?status=queued',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://meneame.net/rss', 'https://www.meneame.net/rss'],
  [
    'https://www.meneame.net/m/tecnologia/comments_rss/?id=4248219',
    'https://www.meneame.net/m/tecnologia/comments_rss?id=4248219',
  ],
]

const feedBuildCases: Array<[MeneameKey, UrlValues, string]> = [
  ['posts', {}, 'https://www.meneame.net/rss'],
  ['comments', {}, 'https://www.meneame.net/comments_rss'],
  ['community', { community: 'tecnologia' }, 'https://www.meneame.net/m/tecnologia/rss'],
  [
    'community-comments',
    { community: 'tecnologia' },
    'https://www.meneame.net/m/tecnologia/comments_rss',
  ],
  ['story-comments', { storyId: '4248219' }, 'https://www.meneame.net/comments_rss?id=4248219'],
  [
    'story-comments',
    { community: 'tecnologia', storyId: '4248219' },
    'https://www.meneame.net/m/tecnologia/comments_rss?id=4248219',
  ],
]

describe('meneame', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(meneame, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(meneame, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(meneame, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(meneame, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(meneame.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
