import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { craftisian } from './craftisian.js'

type CraftisianKey = Parameters<typeof craftisian.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://craftisian.com/feed/blogs/dutchy', { key: 'craftisian:user-blog' }],
  ['https://cards.craftisian.com/feed/blogs/dutchy', { key: 'craftisian:user-blog' }],
  ['https://craftisian.com/feed/blogs', { key: 'craftisian:blogs' }],
  ['https://cards.craftisian.com/feed/blogs', { key: 'craftisian:blogs' }],
  ['https://craftisian.com/feed/projects', { key: 'craftisian:projects' }],
  ['https://cards.craftisian.com/feed/projects', { key: 'craftisian:projects' }],
  ['https://craftisian.com/feed/topics', { key: 'craftisian:topics' }],
  ['https://cards.craftisian.com/feed/topics', { key: 'craftisian:topics' }],
  ['https://craftisian.com/feed/questions', { key: 'craftisian:questions' }],
  ['https://cards.craftisian.com/feed/questions', { key: 'craftisian:questions' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.craftisian.com/feed/blogs/Dutchy/', { key: 'craftisian:user-blog' }],
]

const unclaimedUrls = [
  'https://craftisian.com/Dutchy',
  'https://craftisian.com/feed',
  'https://craftisian.com/feed/articles',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://cards.craftisian.com/feed/blogs/dutchy', 'https://craftisian.com/feed/blogs/dutchy'],
  ['https://cards.craftisian.com/feed/blogs', 'https://craftisian.com/feed/blogs'],
  ['https://cards.craftisian.com/feed/projects', 'https://craftisian.com/feed/projects'],
  ['https://cards.craftisian.com/feed/topics', 'https://craftisian.com/feed/topics'],
  ['https://cards.craftisian.com/feed/questions', 'https://craftisian.com/feed/questions'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://craftisian.com/feed/blogs/Dutchy', 'https://craftisian.com/feed/blogs/dutchy'],
]

const feedBuildCases: Array<[CraftisianKey, UrlValues, string]> = [
  ['user-blog', { username: 'dutchy' }, 'https://craftisian.com/feed/blogs/dutchy'],
  ['blogs', {}, 'https://craftisian.com/feed/blogs'],
  ['projects', {}, 'https://craftisian.com/feed/projects'],
  ['topics', {}, 'https://craftisian.com/feed/topics'],
  ['questions', {}, 'https://craftisian.com/feed/questions'],
]

describe('craftisian', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(craftisian, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(craftisian.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(craftisian, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(craftisian, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(craftisian, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(craftisian.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
