import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { nevasport } from './nevasport.js'

type NevasportKey = Parameters<typeof nevasport.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.nevasport.com/feeds.php?from=blogs&id_blogs=1057', { key: 'nevasport:blog' }],
  ['https://www.nevasport.com/feeds.php?from=blogs', { key: 'nevasport:blogs' }],
  ['https://www.nevasport.com/feeds.php?id_blogs=1057&from=blogs', { key: 'nevasport:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://nevasport.com/feeds.php?from=blogs&id_blogs=1057', { key: 'nevasport:blog' }],
]

const unclaimedUrls = [
  'https://www.nevasport.com/feeds.php?from=noticias',
  'https://www.nevasport.com/phorum/feed.php?5,type=rss',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.nevasport.com/feeds.php?id_blogs=1057&from=blogs',
    'https://www.nevasport.com/feeds.php?from=blogs&id_blogs=1057',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://nevasport.com/feeds.php?from=blogs&id_blogs=1057',
    'https://www.nevasport.com/feeds.php?from=blogs&id_blogs=1057',
  ],
]

const feedBuildCases: Array<[NevasportKey, UrlValues, string]> = [
  ['blog', { blogId: '1057' }, 'https://www.nevasport.com/feeds.php?from=blogs&id_blogs=1057'],
  ['blogs', {}, 'https://www.nevasport.com/feeds.php?from=blogs'],
]

describe('nevasport', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(nevasport, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(nevasport.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(nevasport, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(nevasport, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(nevasport, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(nevasport.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
