import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { nordicNewsrooms } from './nordicNewsrooms.js'

type NordicNewsroomsKey = Parameters<typeof nordicNewsrooms.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
    { key: 'nordic-newsrooms:publisher-releases' },
  ],
  [
    'https://kommunikasjon.ntb.no/rss/releases/latest?publisherId=1624',
    { key: 'nordic-newsrooms:publisher-releases' },
  ],
  [
    'https://via.ritzau.dk/rss/releases/latest?publisherId=1624',
    { key: 'nordic-newsrooms:publisher-releases' },
  ],
  [
    'https://via.tt.se/rss/releases/latest?publisherId=1624',
    { key: 'nordic-newsrooms:publisher-releases' },
  ],
  [
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624&lang=sv',
    { key: 'nordic-newsrooms:publisher-releases' },
  ],
  [
    'https://www.sttinfo.fi/pressroom/latest?publisherId=1624',
    { key: 'nordic-newsrooms:publisher-releases' },
  ],
  ['https://www.sttinfo.fi/rss/releases/latest', { key: 'nordic-newsrooms:releases' }],
  ['https://www.sttinfo.fi/rss/releases/latest?lang=sv', { key: 'nordic-newsrooms:releases' }],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?publisherId=69821795',
    { key: 'nordic-newsrooms:publisher-announcements' },
  ],
  [
    'https://kommunikasjon.ntb.no/rss/announcements/latest?publisherId=69821795',
    { key: 'nordic-newsrooms:publisher-announcements' },
  ],
  [
    'https://via.ritzau.dk/rss/announcements/latest?publisherId=69821795',
    { key: 'nordic-newsrooms:publisher-announcements' },
  ],
  [
    'https://via.tt.se/rss/announcements/latest?publisherId=69821795',
    { key: 'nordic-newsrooms:publisher-announcements' },
  ],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?publisherId=69821795&lang=en',
    { key: 'nordic-newsrooms:publisher-announcements' },
  ],
  ['https://www.sttinfo.fi/rss/announcements/latest', { key: 'nordic-newsrooms:announcements' }],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?lang=sv',
    { key: 'nordic-newsrooms:announcements' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624&lang=fi',
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
  ],
  [
    'https://kommunikasjon.ntb.no/rss/releases/latest?publisherId=1624&lang=no',
    'https://kommunikasjon.ntb.no/rss/releases/latest?publisherId=1624',
  ],
  [
    'https://via.ritzau.dk/rss/releases/latest?publisherId=1624&lang=da',
    'https://via.ritzau.dk/rss/releases/latest?publisherId=1624',
  ],
  [
    'https://via.tt.se/rss/releases/latest?publisherId=1624&lang=sv',
    'https://via.tt.se/rss/releases/latest?publisherId=1624',
  ],
  [
    'https://www.sttinfo.fi/rss/releases/latest?lang=sv&publisherId=1624',
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624&lang=sv',
  ],
  [
    'https://www.sttinfo.fi/rss/releases/latest?lang=fi',
    'https://www.sttinfo.fi/rss/releases/latest',
  ],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?lang=fi',
    'https://www.sttinfo.fi/rss/announcements/latest',
  ],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?publisherId=69821795&lang=fi',
    'https://www.sttinfo.fi/rss/announcements/latest?publisherId=69821795',
  ],
  [
    'https://www.sttinfo.fi/rss/announcements/latest?publisherId=69821795&lang=en',
    'https://www.sttinfo.fi/rss/announcements/latest?publisherId=69821795&lang=en',
  ],
  [
    'https://www.sttinfo.fi/pressroom/latest?publisherId=1624',
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.sttinfo.fi/rss/releases/latest/?publisherId=1624',
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
  ],
  [
    'https://sttinfo.fi/rss/releases/latest?publisherId=1624',
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
  ],
]

const feedBuildCases: Array<[NordicNewsroomsKey, UrlValues, string]> = [
  [
    'publisher-releases',
    { host: 'www.sttinfo.fi', publisherId: '1624' },
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
  ],
  [
    'publisher-releases',
    { host: 'www.sttinfo.fi', publisherId: '1624', lang: 'sv' },
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624&lang=sv',
  ],
  [
    'publisher-releases',
    { host: 'www.sttinfo.fi', publisherId: '1624', lang: 'fi' },
    'https://www.sttinfo.fi/rss/releases/latest?publisherId=1624',
  ],
  [
    'publisher-announcements',
    { host: 'via.tt.se', publisherId: '3241125' },
    'https://via.tt.se/rss/announcements/latest?publisherId=3241125',
  ],
  ['releases', { host: 'via.ritzau.dk' }, 'https://via.ritzau.dk/rss/releases/latest'],
  ['announcements', { host: 'via.tt.se' }, 'https://via.tt.se/rss/announcements/latest'],
]

describe('nordicNewsrooms', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(nordicNewsrooms, [value, expected], false)
    })

    it('should return undefined for the page of a newsroom', () => {
      const value = 'https://www.sttinfo.fi/uutishuone/1624/suomen-yrittajat'

      expect(nordicNewsrooms.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(nordicNewsrooms, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(nordicNewsrooms, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(nordicNewsrooms.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
