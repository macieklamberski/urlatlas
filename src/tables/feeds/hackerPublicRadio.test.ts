import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { hackerPublicRadio } from './hackerPublicRadio.js'

type HackerPublicRadioKey = Parameters<typeof hackerPublicRadio.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://hackerpublicradio.org/hpr_mp3_rss.php', { key: 'hacker-public-radio:episodes' }],
  ['https://hackerpublicradio.org/hpr_rss.php', { key: 'hacker-public-radio:episodes' }],
  ['https://hackerpublicradio.org/rss.php', { key: 'hacker-public-radio:episodes' }],
  ['https://hackerpublicradio.org/hpr_spx_rss.php', { key: 'hacker-public-radio:episodes' }],
  ['https://hackerpublicradio.org/hpr_ogg_rss.php', { key: 'hacker-public-radio:episodes' }],
  ['https://hackerpublicradio.org/hpr_opus_rss.php', { key: 'hacker-public-radio:episodes' }],
  ['https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192', { key: 'hacker-public-radio:host' }],
  ['https://hackerpublicradio.org/hpr_rss.php?hostid=192', { key: 'hacker-public-radio:host' }],
  ['https://hackerpublicradio.org/rss.php?hostid=192', { key: 'hacker-public-radio:host' }],
  ['https://hackerpublicradio.org/hpr_spx_rss.php?hostid=192', { key: 'hacker-public-radio:host' }],
  ['https://hackerpublicradio.org/hpr_ogg_rss.php?hostid=192', { key: 'hacker-public-radio:host' }],
  [
    'https://hackerpublicradio.org/hpr_opus_rss.php?hostid=192',
    { key: 'hacker-public-radio:host' },
  ],
  [
    'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108',
    { key: 'hacker-public-radio:series' },
  ],
  ['https://hackerpublicradio.org/hpr_rss.php?series=108', { key: 'hacker-public-radio:series' }],
  ['https://hackerpublicradio.org/rss.php?series=108', { key: 'hacker-public-radio:series' }],
  [
    'https://hackerpublicradio.org/hpr_spx_rss.php?series=108',
    { key: 'hacker-public-radio:series' },
  ],
  [
    'https://hackerpublicradio.org/hpr_ogg_rss.php?series=108',
    { key: 'hacker-public-radio:series' },
  ],
  [
    'https://hackerpublicradio.org/hpr_opus_rss.php?series=108',
    { key: 'hacker-public-radio:series' },
  ],
  ['https://hackerpublicradio.org/hpr_total_rss.php', { key: 'hacker-public-radio:all-episodes' }],
  [
    'https://hackerpublicradio.org/hpr_total_ogg_rss.php',
    { key: 'hacker-public-radio:all-episodes' },
  ],
  [
    'https://hackerpublicradio.org/hpr_total_opus_rss.php',
    { key: 'hacker-public-radio:all-episodes' },
  ],
  [
    'https://hackerpublicradio.org/hpr_total_spx_rss.php',
    { key: 'hacker-public-radio:all-episodes' },
  ],
  [
    'https://hackerpublicradio.org/rss-future.php',
    { key: 'hacker-public-radio:upcoming-episodes' },
  ],
  ['https://hackerpublicradio.org/comments.rss', { key: 'hacker-public-radio:comments' }],
  ['https://hackerpublicradio.org/comments_rss.php', { key: 'hacker-public-radio:comments' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://hackerpublicradio.org/hpr_rss.php', 'https://hackerpublicradio.org/hpr_mp3_rss.php'],
  ['https://hackerpublicradio.org/rss.php', 'https://hackerpublicradio.org/hpr_mp3_rss.php'],
  [
    'https://hackerpublicradio.org/hpr_spx_rss.php',
    'https://hackerpublicradio.org/hpr_mp3_rss.php',
  ],
  [
    'https://hackerpublicradio.com/hpr_mp3_rss.php',
    'https://hackerpublicradio.org/hpr_mp3_rss.php',
  ],
  [
    'https://hackerpublicradio.com/hpr_ogg_rss.php',
    'https://hackerpublicradio.org/hpr_ogg_rss.php',
  ],
  [
    'https://hackerpublicradio.org/hpr_rss.php?hostid=192',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192',
  ],
  [
    'https://hackerpublicradio.org/rss.php?hostid=192',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192',
  ],
  [
    'https://hackerpublicradio.org/hpr_spx_rss.php?hostid=192',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192',
  ],
  [
    'https://hackerpublicradio.com/hpr_mp3_rss.php?hostid=192',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192',
  ],
  [
    'https://hackerpublicradio.com/hpr_ogg_rss.php?hostid=192',
    'https://hackerpublicradio.org/hpr_ogg_rss.php?hostid=192',
  ],
  [
    'https://hackerpublicradio.org/hpr_rss.php?series=108',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108',
  ],
  [
    'https://hackerpublicradio.org/rss.php?series=108',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108',
  ],
  [
    'https://hackerpublicradio.org/hpr_spx_rss.php?series=108',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108',
  ],
  [
    'https://hackerpublicradio.com/hpr_mp3_rss.php?series=108',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108',
  ],
  [
    'https://hackerpublicradio.com/hpr_ogg_rss.php?series=108',
    'https://hackerpublicradio.org/hpr_ogg_rss.php?series=108',
  ],
  [
    'https://hackerpublicradio.org/rss.php?format=ogg&series=108',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108&format=ogg',
  ],
  [
    'https://hackerpublicradio.org/hpr_mp3_rss.php?full=1&gomax=1&series=108',
    'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108&full=1&gomax=1',
  ],
  [
    'https://hackerpublicradio.com/hpr_total_rss.php',
    'https://hackerpublicradio.org/hpr_total_rss.php',
  ],
  [
    'https://hackerpublicradio.com/hpr_total_opus_rss.php',
    'https://hackerpublicradio.org/hpr_total_opus_rss.php',
  ],
  [
    'https://hackerpublicradio.org/hpr_total_spx_rss.php',
    'https://hackerpublicradio.org/hpr_total_rss.php',
  ],
  ['https://hackerpublicradio.com/rss-future.php', 'https://hackerpublicradio.org/rss-future.php'],
  ['https://hackerpublicradio.com/comments.rss', 'https://hackerpublicradio.org/comments.rss'],
  ['https://hackerpublicradio.org/comments_rss.php', 'https://hackerpublicradio.org/comments.rss'],
]

const feedBuildCases: Array<[HackerPublicRadioKey, UrlValues, string]> = [
  ['host', { hostId: '192' }, 'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192'],
  ['series', { seriesId: '108' }, 'https://hackerpublicradio.org/hpr_mp3_rss.php?series=108'],
  ['episodes', {}, 'https://hackerpublicradio.org/hpr_mp3_rss.php'],
  ['all-episodes', {}, 'https://hackerpublicradio.org/hpr_total_rss.php'],
  [
    'host',
    { hostId: '192', encoding: 'ogg' },
    'https://hackerpublicradio.org/hpr_ogg_rss.php?hostid=192',
  ],
  [
    'series',
    { seriesId: '108', encoding: 'ogg' },
    'https://hackerpublicradio.org/hpr_ogg_rss.php?series=108',
  ],
  ['episodes', { encoding: 'ogg' }, 'https://hackerpublicradio.org/hpr_ogg_rss.php'],
  ['all-episodes', { encoding: 'ogg' }, 'https://hackerpublicradio.org/hpr_total_ogg_rss.php'],
  ['upcoming-episodes', {}, 'https://hackerpublicradio.org/rss-future.php'],
  ['comments', {}, 'https://hackerpublicradio.org/comments.rss'],
]

describe('hackerPublicRadio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hackerPublicRadio, [value, expected], false)
    })

    it('should return undefined for a feed in another encoding', () => {
      const value = 'https://hackerpublicradio.org/hpr_flac_rss.php'

      expect(hackerPublicRadio.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(hackerPublicRadio, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(hackerPublicRadio.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
