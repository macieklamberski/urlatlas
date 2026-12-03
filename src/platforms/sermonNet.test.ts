import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { sermonNet } from './sermonNet.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.sermon.net/rss/sermons/audio', { key: 'sermon-net:channel' }],
  ['http://example.sermon.net/rss/sermons/audio', { key: 'sermon-net:channel' }],
  ['https://example.sermon.net/rss/main%2Fextra/audio', { key: 'sermon-net:channel' }],
  ['https://example.sermon.net/rss/sermons', { key: 'sermon-net:channel-media' }],
  ['https://example.sermon.net/rss/sermons/video', { key: 'sermon-net:channel-video' }],
  ['https://example.sermon.net/rss/sermons/audio_pdf', { key: 'sermon-net:channel-audio-pdf' }],
  ['https://example.sermon.net/rss', { key: 'sermon-net:church' }],
  ['http://example.sermon.net/rss', { key: 'sermon-net:church' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.sermon.net/rss/', { key: 'sermon-net:church' }],
]

const feedMainUrls = [
  'https://example.sermon.net/rss/sermons/audio',
  'http://example.sermon.net/rss/sermons/audio',
  'https://example.sermon.net/rss/sermons',
  'https://example.sermon.net/rss',
  'http://example.sermon.net/rss',
]

const feedLeftAloneUrls = ['https://example.sermon.net/main/sermons', 'https://example.com/rss']

const pageCases: Array<PageCase> = [
  [
    'https://gracehillchurch.sermon.net/',
    'church',
    { host: 'gracehillchurch.sermon.net', scheme: 'https' },
  ],
  [
    'https://gracehillchurch.sermon.net/main/main/21538657',
    'channel',
    {
      host: 'gracehillchurch.sermon.net',
      mediaCentre: 'main',
      channel: 'main',
      scheme: 'https',
    },
  ],
  [
    'https://oakchapel.sermon.net/main/bob',
    'channel',
    { host: 'oakchapel.sermon.net', mediaCentre: 'main', channel: 'bob', scheme: 'https' },
  ],
  [
    'https://alicechurch.sermon.net/Sermon_Player',
    'church',
    { host: 'alicechurch.sermon.net', scheme: 'https' },
  ],
  [
    'https://gracehillchurch.sermon.net/main/gracehill',
    'channel',
    {
      host: 'gracehillchurch.sermon.net',
      mediaCentre: 'main',
      channel: 'gracehill',
      scheme: 'https',
    },
  ],
  [
    'https://gracehillchurch.sermon.net/main/shared',
    'channel',
    { host: 'gracehillchurch.sermon.net', mediaCentre: 'main', channel: 'shared', scheme: 'https' },
  ],
  ['https://bobchurch.sermon.net/', 'church', { host: 'bobchurch.sermon.net', scheme: 'https' }],
  [
    'https://riverchurch.sermon.net/',
    'church',
    { host: 'riverchurch.sermon.net', scheme: 'https' },
  ],
  [
    'http://example.sermon.net/main/sermons',
    'channel',
    { host: 'example.sermon.net', mediaCentre: 'main', channel: 'sermons', scheme: 'http' },
  ],
  [
    'https://example.sermon.net/main/bob',
    'channel',
    { host: 'example.sermon.net', mediaCentre: 'main', channel: 'bob', scheme: 'https' },
  ],
  ['http://example.sermon.net/', 'church', { host: 'example.sermon.net', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example.sermon.net/',
  'https://www.sermon.net/',
  'https://sermon.net/',
  'https://example.com/',
  'not-a-url',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.sermon.net/rss/', 'https://example.sermon.net/rss'],
]

describe('sermonNet', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = sermonNet.feeds.readUrl(value)

      expect(sermonNet.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://example.sermon.net/main/sermons'

      expect(sermonNet.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church home', () => {
      const value = 'https://example.sermon.net/'

      expect(sermonNet.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a media kind no row lists', () => {
      const value = 'https://example.sermon.net/rss/sermons/text'

      expect(sermonNet.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church feed path on the www host', () => {
      const value = 'https://www.sermon.net/rss'

      expect(sermonNet.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church feed path on the apex', () => {
      const value = 'https://sermon.net/rss'

      expect(sermonNet.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church feed path on a nested subdomain', () => {
      const value = 'https://blog.example.sermon.net/rss'

      expect(sermonNet.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(sermonNet.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(sermonNet.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the audio feed of the channel a channel page names', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons/audio'
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the all-media feed of a channel', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons'
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-media', { values: params })).toBe(expected)
    })

    it('should build the video feed of a channel', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons/video'
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-video', { values: params })).toBe(expected)
    })

    it('should build the audio and PDF feed of a channel', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons/audio_pdf'
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-audio-pdf', { values: params })).toBe(expected)
    })

    it('should build the church feed', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const expected = 'https://example.sermon.net/rss'
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('church')).toBe(expected)
    })

    it('should encode a slash in a channel', () => {
      const value = 'https://example.sermon.net/'
      const params = { channel: 'main/extra' }
      const expected = 'https://example.sermon.net/rss/main%2Fextra/audio'
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http church page', () => {
      const value = 'http://example.sermon.net/'
      const expected = 'http://example.sermon.net/rss'
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('church')).toBe(expected)
    })

    it('should return undefined for the channel feed without a channel', () => {
      const value = 'https://example.sermon.net/'
      const params = {}
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBeUndefined()
    })

    it('should return undefined for the church feed without a page', () => {
      expect(sermonNet.feeds.getFeedUrl('church')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the church feed with its hint', () => {
      const value = 'https://example.sermon.net/'
      const expected: FeedEntry = {
        uri: 'https://example.sermon.net/rss',
        hint: { key: 'sermon-net:church' },
      }
      const pageFeeds = sermonNet.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('church')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = sermonNet.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sermonNet])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = sermonNet.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sermonNet])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sermonNet])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [sermonNet])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = sermonNet.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(sermonNet.pages.readUrl(value)).toBeUndefined()
    })
  })
})
