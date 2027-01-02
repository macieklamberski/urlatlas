import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { listenStyle } from './listenStyle.js'

type ListenStyleKey = Parameters<typeof listenStyle.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.listen.style/p/1minute/rss', { key: 'listen-style:podcast' }],
  ['https://listen.style/p/1minute/rss', { key: 'listen-style:podcast' }],
  ['https://listen.style/p/gochiso_3/rss/hosted', { key: 'listen-style:hosted-episodes' }],
  ['https://rss.listen.style/p/gochiso_3/rss/hosted', { key: 'listen-style:hosted-episodes' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://listen.style/p/1minute/rss', 'https://rss.listen.style/p/1minute/rss'],
  [
    'https://rss.listen.style/p/gochiso_3/rss/hosted',
    'https://listen.style/p/gochiso_3/rss/hosted',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://listen.style/p/1minute/rss/', 'https://rss.listen.style/p/1minute/rss'],
  ['https://rss.listen.style/p/1MINUTE/rss', 'https://rss.listen.style/p/1minute/rss'],
]

const feedBuildCases: Array<[ListenStyleKey, UrlValues, string]> = [
  ['podcast', { show: '1minute' }, 'https://rss.listen.style/p/1minute/rss'],
  ['hosted-episodes', { show: 'gochiso_3' }, 'https://listen.style/p/gochiso_3/rss/hosted'],
]

describe('listenStyle', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(listenStyle, [value, expected], false)
    })

    it('should return undefined for the page of a show', () => {
      const value = 'https://listen.style/p/1minute'

      expect(listenStyle.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(listenStyle, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(listenStyle, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(listenStyle.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
