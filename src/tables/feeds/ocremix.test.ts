import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { ocremix } from './ocremix.js'

type OcremixKey = Parameters<typeof ocremix.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://ocremix.org/artist/1/yuzo-koshiro/rss/remixes', { key: 'ocremix:artist' }],
  ['https://ocremix.org/feeds/ten20/', { key: 'ocremix:latest' }],
  ['https://ocremix.org/torrents/rss', { key: 'ocremix:torrents' }],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://ocremix.org/feeds/ten20', 'https://ocremix.org/feeds/ten20/'],
  ['https://www.ocremix.org/torrents/rss/', 'https://ocremix.org/torrents/rss'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://ocremix.org/artist/1/yuzo-koshiro',
  'https://ocremix.org/artist/1/rss/remixes',
]

const feedBuildCases: Array<[OcremixKey, UrlValues, string]> = [
  [
    'artist',
    { artistId: '1', slug: 'yuzo-koshiro' },
    'https://ocremix.org/artist/1/yuzo-koshiro/rss/remixes',
  ],
  ['latest', {}, 'https://ocremix.org/feeds/ten20/'],
  ['torrents', {}, 'https://ocremix.org/torrents/rss'],
]

describe('ocremix', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(ocremix, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(ocremix.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(ocremix, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(ocremix.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
