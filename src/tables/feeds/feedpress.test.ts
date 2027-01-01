import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedBuildOptions } from '../../types.js'
import { feedpress } from './feedpress.js'

type FeedpressKey = Parameters<typeof feedpress.getFeedUrl>[0]

type FeedPick = Pick<FeedBuildOptions, 'format' | 'variant'>

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feedpress.me/sixcolors', { key: 'feedpress:feed' }],
  ['https://feedpress.me/sixcolors.xml', { key: 'feedpress:feed' }],
  ['https://feedpress.me/td/feed', { key: 'feedpress:feed' }],
  ['https://feedpress.me/td/feed.xml', { key: 'feedpress:feed' }],
  ['https://feedpress.me/sixcolors.json', { key: 'feedpress:feed', format: 'json' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feedpress.me/sixcolors/', { key: 'feedpress:feed' }],
  ['http://www.feedpress.me/sixcolors', { key: 'feedpress:feed' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feedpress.me/sixcolors.xml', 'https://feedpress.me/sixcolors'],
  ['https://feedpress.me/td/feed.xml', 'https://feedpress.me/td/feed'],
  ['https://feedpress.me/sixcolors?type=xml', 'https://feedpress.me/sixcolors'],
  ['https://feedpress.me/td/feed', 'https://feedpress.me/td/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feedpress.me/td/feed/', 'https://feedpress.me/td/feed'],
  ['https://feedpress.me/sixcolors/', 'https://feedpress.me/sixcolors'],
  ['http://www.feedpress.me/sixcolors', 'http://feedpress.me/sixcolors'],
]

const feedBuildCases: Array<[FeedpressKey, UrlValues, string]> = [
  ['feed', { feed: 'sixcolors' }, 'https://feedpress.me/sixcolors'],
  ['feed', { feed: 'td', subfeed: 'feed' }, 'https://feedpress.me/td/feed'],
]

const feedPickedCases: Array<[FeedpressKey, UrlValues, FeedPick, string]> = [
  ['feed', { feed: 'sixcolors' }, { format: 'json' }, 'https://feedpress.me/sixcolors.json'],
]

describe('feedpress', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(feedpress, [value, expected], false)
    })

    it('should return undefined for the home page', () => {
      const value = 'https://feedpress.me/'

      expect(feedpress.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file under ~sources', () => {
      const value = 'https://feedpress.me/~sources/sample.xml'

      expect(feedpress.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(feedpress, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(feedpress, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(feedpress, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(feedpress.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it.each(feedPickedCases)(
      'should build the %s feed of %o for %o',
      (key, value, pick, expected) => {
        expect(feedpress.getFeedUrl(key, { values: value, ...pick })).toBe(expected)
      },
    )
  })
})
