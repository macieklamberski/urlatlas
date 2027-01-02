import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { podcastMirror } from './podcastMirror.js'

type PodcastMirrorKey = Parameters<typeof podcastMirror.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.podcastmirror.com/zavtracast', { key: 'podcast-mirror:podcast' }],
  ['https://feeds.podcastmirror.com/ricochet/superfeed', { key: 'podcast-mirror:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.podcastmirror.com/zavtracast/', { key: 'podcast-mirror:podcast' }],
]

const unclaimedUrls = ['https://www.podcastmirror.com/podcasting-2-0-documentation']

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds.podcastmirror.com/zavtracast/', 'https://feeds.podcastmirror.com/zavtracast'],
]

const feedBuildCases: Array<[PodcastMirrorKey, UrlValues, string]> = [
  ['podcast', { slug: 'zavtracast' }, 'https://feeds.podcastmirror.com/zavtracast'],
  [
    'podcast',
    { folder: 'ricochet', slug: 'superfeed' },
    'https://feeds.podcastmirror.com/ricochet/superfeed',
  ],
]

describe('podcastMirror', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podcastMirror, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(podcastMirror.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(podcastMirror, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(podcastMirror, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(podcastMirror.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
