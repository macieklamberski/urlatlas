import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedBuildOptions } from '../../types.js'
import { activerain } from './activerain.js'

type ActiverainKey = Parameters<typeof activerain.getFeedUrl>[0]

type FeedPick = Pick<FeedBuildOptions, 'format' | 'variant'>

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://activerain.com/blogs/debe/rss', { key: 'activerain:posts', format: 'rss' }],
  ['https://activerain.com/blogs/debe/rss.xml', { key: 'activerain:posts', format: 'rss' }],
  ['https://activerain.com/blogs/debe/atom', { key: 'activerain:posts', format: 'atom' }],
  ['https://activerain.com/index.rss', { key: 'activerain:all-posts', format: 'rss' }],
  ['https://activerain.com/index.rss.xml', { key: 'activerain:all-posts', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.activerain.com/blogs/debe/rss', { key: 'activerain:posts', format: 'rss' }],
  ['https://activerain.com/blogs/debe/rss/', { key: 'activerain:posts', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://activerain.com/blogs/debe/rss.xml', 'https://activerain.com/blogs/debe/rss'],
  ['https://activerain.com/index.rss.xml', 'https://activerain.com/index.rss'],
  ['https://activerain.com/blogs/debe/rss?page=2', 'https://activerain.com/blogs/debe/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.activerain.com/blogs/debe/rss', 'http://activerain.com/blogs/debe/rss'],
  ['https://activerain.com/blogs/debe/atom/', 'https://activerain.com/blogs/debe/atom'],
]

const feedBuildCases: Array<[ActiverainKey, UrlValues, string]> = [
  ['posts', { blog: 'debe' }, 'https://activerain.com/blogs/debe/rss'],
  ['all-posts', {}, 'https://activerain.com/index.rss'],
]

const feedPickedCases: Array<[ActiverainKey, UrlValues, FeedPick, string]> = [
  ['posts', { blog: 'debe' }, { format: 'atom' }, 'https://activerain.com/blogs/debe/atom'],
]

describe('activerain', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(activerain, [value, expected], false)
    })

    it('should return undefined for the page of a blog', () => {
      const value = 'https://activerain.com/blogs/debe'

      expect(activerain.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(activerain, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(activerain, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(activerain, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(activerain.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it.each(feedPickedCases)(
      'should build the %s feed of %o for %o',
      (key, value, pick, expected) => {
        expect(activerain.getFeedUrl(key, { values: value, ...pick })).toBe(expected)
      },
    )
  })
})
