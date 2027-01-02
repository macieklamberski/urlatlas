import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { well } from './well.js'

type WellKey = Parameters<typeof well.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://people.well.com/conf/inkwell.vue/topics/newtopics.rss', { key: 'well:conference' }],
  ['https://people.well.com/conf/inkwell.vue/topics/568/recent.rss', { key: 'well:topic' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.well.com/conf/inkwell.vue/topics/newtopics.rss', { key: 'well:conference' }],
  ['https://www.well.com/conf/inkwell.vue/topics/568/recent.rss', { key: 'well:topic' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://well.com/conf/inkwell.vue/topics/568/recent.rss',
    'https://people.well.com/conf/inkwell.vue/topics/568/recent.rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.well.com/conf/inkwell.vue/topics/newtopics.rss',
    'https://people.well.com/conf/inkwell.vue/topics/newtopics.rss',
  ],
]

const feedBuildCases: Array<[WellKey, UrlValues, string]> = [
  [
    'conference',
    { conference: 'inkwell.vue' },
    'https://people.well.com/conf/inkwell.vue/topics/newtopics.rss',
  ],
  [
    'topic',
    { conference: 'inkwell.vue', topicId: '568' },
    'https://people.well.com/conf/inkwell.vue/topics/568/recent.rss',
  ],
]

describe('well', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(well, [value, expected], false)
    })

    it('should return undefined for the page of a conference', () => {
      const value = 'https://people.well.com/conf/inkwell.vue/topics/'

      expect(well.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(well, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(well, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(well, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(well.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
