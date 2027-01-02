import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedFormat } from '../../types.js'
import { klab } from './klab.js'

type KlabKey = Parameters<typeof klab.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://klab.lv/users/eizhens/data/rss', { key: 'klab:posts', format: 'rss' }],
  ['http://klab.lv/~eizhens/data/rss', { key: 'klab:posts', format: 'rss' }],
  ['http://klab.lv/users/eizhens/data/atom', { key: 'klab:posts', format: 'atom' }],
  ['http://klab.lv/~eizhens/data/atom', { key: 'klab:posts', format: 'atom' }],
  ['http://klab.lv/community/krogi/data/rss', { key: 'klab:community-posts', format: 'rss' }],
  ['http://klab.lv/community/krogi/data/atom', { key: 'klab:community-posts', format: 'atom' }],
  ['http://klab.lv/stats/latest-rss.bml', { key: 'klab:latest', format: 'rdf' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.klab.lv/users/eizhens/data/rss/', { key: 'klab:posts', format: 'rss' }],
]

const unclaimedUrls = ['http://klab.lv/users/eizhens/data/foaf', 'http://klab.lv/users/eizhens/']

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://klab.lv/users/eizhens/data/rss', 'http://klab.lv/users/eizhens/data/rss'],
  ['http://klab.lv/~eizhens/data/rss', 'http://klab.lv/users/eizhens/data/rss'],
  ['http://klab.lv/~eizhens/data/atom', 'http://klab.lv/users/eizhens/data/atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://klab.lv/users/Eizhens/data/rss', 'http://klab.lv/users/eizhens/data/rss'],
  ['http://klab.lv/community/Krogi/data/atom', 'http://klab.lv/community/krogi/data/atom'],
]

const feedBuildCases: Array<[KlabKey, UrlValues, string, FeedFormat]> = [
  ['posts', { username: 'eizhens' }, 'http://klab.lv/users/eizhens/data/rss', 'rss'],
  ['posts', { username: 'eizhens' }, 'http://klab.lv/users/eizhens/data/atom', 'atom'],
  ['community-posts', { community: 'krogi' }, 'http://klab.lv/community/krogi/data/rss', 'rss'],
  ['community-posts', { community: 'krogi' }, 'http://klab.lv/community/krogi/data/atom', 'atom'],
  ['latest', {}, 'http://klab.lv/stats/latest-rss.bml', 'rdf'],
]

describe('klab', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(klab, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(klab.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(klab, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(klab, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(klab, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected, format) => {
      expect(klab.getFeedUrl(key, { values: value, format })).toBe(expected)
    })
  })
})
