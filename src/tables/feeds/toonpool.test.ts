import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { toonpool } from './toonpool.js'

type ToonpoolKey = Parameters<typeof toonpool.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://www.toonpool.com/feeds/collections/1273', { key: 'toonpool:collection' }],
  ['https://de.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://el.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://es.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://fr.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://it.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://nl.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://tr.toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://toonpool.com/feeds/artists/Erl', { key: 'toonpool:artist' }],
  ['https://www.toonpool.com/feeds/artists/Erl/', { key: 'toonpool:artist' }],
  ['https://www.toonpool.com/feeds/collections/1273/', { key: 'toonpool:collection' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://de.toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  ['https://el.toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  ['https://es.toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  ['https://fr.toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  ['https://it.toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  ['https://nl.toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  ['https://tr.toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  [
    'https://nl.toonpool.com/feeds/collections/1273',
    'https://www.toonpool.com/feeds/collections/1273',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://toonpool.com/feeds/artists/Erl', 'https://www.toonpool.com/feeds/artists/Erl'],
  ['https://www.toonpool.com/feeds/artists/Erl/', 'https://www.toonpool.com/feeds/artists/Erl'],
  [
    'https://www.toonpool.com/feeds/collections/1273/',
    'https://www.toonpool.com/feeds/collections/1273',
  ],
]

const feedBuildCases: Array<[ToonpoolKey, UrlValues, string]> = [
  [
    'artist',
    { artist: 'yasar kemal turan' },
    'https://www.toonpool.com/feeds/artists/yasar%20kemal%20turan',
  ],
  ['collection', { collectionId: '1273' }, 'https://www.toonpool.com/feeds/collections/1273'],
]

describe('toonpool', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(toonpool, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(toonpool, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(toonpool, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(toonpool, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(toonpool.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
