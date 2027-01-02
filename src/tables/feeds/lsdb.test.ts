import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { lsdb } from './lsdb.js'

type LsdbKey = Parameters<typeof lsdb.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://lsdb.eu/events/view/103929.rss', { key: 'lsdb:event' }],
  ['https://lsdb.nl/events/view/103929.rss', { key: 'lsdb:event' }],
  ['https://lsdb.eu/artists/view/1.rss', { key: 'lsdb:artist' }],
  ['https://lsdb.nl/artists/view/1.rss', { key: 'lsdb:artist' }],
  ['https://lsdb.eu/livesets.rss', { key: 'lsdb:livesets' }],
  ['https://lsdb.nl/livesets.rss', { key: 'lsdb:livesets' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.lsdb.eu/livesets.rss', { key: 'lsdb:livesets' }],
]

const unclaimedUrls = ['https://lsdb.eu/events/view/103929', 'https://lsdb.eu/comments.rss']

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://lsdb.nl/events/view/103929.rss', 'https://lsdb.eu/events/view/103929.rss'],
  ['https://lsdb.nl/artists/view/1.rss', 'https://lsdb.eu/artists/view/1.rss'],
  ['https://lsdb.nl/livesets.rss', 'https://lsdb.eu/livesets.rss'],
]

const feedBuildCases: Array<[LsdbKey, UrlValues, string]> = [
  ['event', { eventId: '103929' }, 'https://lsdb.eu/events/view/103929.rss'],
  ['artist', { artistId: '1' }, 'https://lsdb.eu/artists/view/1.rss'],
  ['livesets', {}, 'https://lsdb.eu/livesets.rss'],
]

describe('lsdb', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(lsdb, [value, expected], false)
    })

    it.each(unclaimedUrls)('should return undefined for %s', (value) => {
      expect(lsdb.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(lsdb, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(lsdb, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(lsdb.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
