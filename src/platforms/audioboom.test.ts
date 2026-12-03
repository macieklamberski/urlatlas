import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import { audioboom } from './audioboom.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://audioboom.com/channels/5016155.rss', { key: 'audioboom:podcast' }],
  ['http://audioboom.com/channels/5016155.rss', { key: 'audioboom:podcast' }],
  ['https://audioboom.com/playlists/12345.rss', { key: 'audioboom:playlist' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.audioboom.com/channels/5050302.rss', { key: 'audioboom:podcast' }],
  ['http://www.audioboom.com/playlists/12345.rss', { key: 'audioboom:playlist' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://audioboom.com/channels/5016155.rss', 'https://audioboom.com/channels/5016155.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.audioboom.com/channels/5050302.rss', 'https://audioboom.com/channels/5050302.rss'],
  ['http://www.audioboom.com/playlists/12345.rss', 'https://audioboom.com/playlists/12345.rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://audioboom.com/channels/5016155',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155' },
  ],
  [
    'https://audioboom.com/channels/5016155-daily-news',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155', slug: 'daily-news' },
  ],
  [
    'https://www.audioboom.com/playlists/12345',
    'playlist',
    { scheme: 'https', host: 'www.audioboom.com', playlistId: '12345' },
  ],
  [
    'https://audioboom.com/playlists/12345-best-of',
    'playlist',
    { scheme: 'https', host: 'audioboom.com', playlistId: '12345', slug: 'best-of' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://audioboom.com/Channels/5016155/episodes',
    'channel',
    { scheme: 'https', host: 'audioboom.com', channelId: '5016155' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://audioboom.com/channels/daily-news',
  'https://audioboom.com/playlists/best-of',
  'https://audioboom.com/channels',
  'https://audioboom.com/posts/5016155',
  'https://example.com/channels/5016155',
]

describe('audioboom', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = audioboom.feeds.readUrl(value)

      expect(audioboom.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://audioboom.com/channels/5016155'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist page', () => {
      const value = 'https://audioboom.com/playlists/12345'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel path under another extension', () => {
      const value = 'https://audioboom.com/channels/5016155.xml'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed extension with no id before it', () => {
      const value = 'https://audioboom.com/channels/.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path outside channels and playlists', () => {
      const value = 'https://audioboom.com/posts/5016155.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/channels/5016155.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = 'https://audioboom.com/channels/5016155-daily-news.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = 'https://audioboom.com/playlists/12345-best-of.rss'

      expect(audioboom.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(audioboom.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a channel', () => {
      const value = { channelId: '5016155' }
      const expected = 'https://audioboom.com/channels/5016155.rss'

      expect(audioboom.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a channel id', () => {
      const value = {}

      expect(audioboom.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should build the feed of a playlist', () => {
      const value = { playlistId: '12345' }
      const expected = 'https://audioboom.com/playlists/12345.rss'

      expect(audioboom.feeds.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should return undefined for the playlist feed without a playlist id', () => {
      const value = {}

      expect(audioboom.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = { channelId: '5016155-daily-news' }

      expect(audioboom.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = { playlistId: '12345-best-of' }

      expect(audioboom.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = audioboom.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [audioboom])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://audioboom.com/channels/5016155.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBe(value)
    })

    it('should keep a playlist feed already on its main URL', () => {
      const value = 'https://audioboom.com/playlists/12345.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBe(value)
    })

    it('should return undefined for a podcast feed with a trailing slash', () => {
      const value = 'http://www.audioboom.com/channels/5016155.rss/'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'http://www.audioboom.com/channels/5016155'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = 'http://www.audioboom.com/channels/5016155-daily-news.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = 'http://www.audioboom.com/playlists/12345-best-of.rss'

      expect(getMainFeedUrl(value, [audioboom])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [audioboom])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://audioboom.com/Channels/5071123'
      const expected = 'channel'
      const page = audioboom.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = audioboom.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(audioboom.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = audioboom.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
