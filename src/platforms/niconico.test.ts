import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { niconico } from './niconico.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://ch.nicovideo.jp/examplechannel/video?rss=2.0', { key: 'niconico:videos' }],
  ['https://ch.nicovideo.jp/examplechannel/live?rss=2.0', { key: 'niconico:live' }],
  ['https://ch.nicovideo.jp/examplechannel/blomaga/nico/feed', { key: 'niconico:blog' }],
  ['http://ch.nicovideo.jp/examplechannel/video?rss=2.0', { key: 'niconico:videos' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://ch.nicovideo.jp/examplechannel/video?rss=2.0',
    'https://ch.nicovideo.jp/examplechannel/video?rss=2.0',
  ],
  [
    'http://ch.nicovideo.jp/examplechannel/live?rss=2.0',
    'https://ch.nicovideo.jp/examplechannel/live?rss=2.0',
  ],
  [
    'http://ch.nicovideo.jp/examplechannel/blomaga/nico/feed',
    'https://ch.nicovideo.jp/examplechannel/blomaga/nico/feed',
  ],
]

const feedMainUrls = [
  'https://ch.nicovideo.jp/examplechannel/video?rss=2.0',
  'https://ch.nicovideo.jp/examplechannel/live?rss=2.0',
  'https://ch.nicovideo.jp/examplechannel/blomaga/nico/feed',
]

const feedLeftAloneUrls = [
  'https://ch.nicovideo.jp/examplechannel/live/?rss=2.0',
  'https://ch.nicovideo.jp/examplechannel/blomaga/nico/feed/',
  'http://ch.nicovideo.jp/examplechannel/video',
  'http://ch.nicovideo.jp/examplechannel/video?rss=atom',
]

const pageCases: Array<PageCase> = [
  ['https://ch.nicovideo.jp/examplechannel', 'channel', { channel: 'examplechannel' }],
  ['https://ch.nicovideo.jp/examplechannel/live', 'live', { channel: 'examplechannel' }],
  ['https://ch.nicovideo.jp/examplechannel/blomaga', 'blomaga', { channel: 'examplechannel' }],
  ['https://ch.nicovideo.jp/live', 'channel', { channel: 'live' }],
  ['https://ch.nicovideo.jp/ExampleChannel/video', 'channel', { channel: 'ExampleChannel' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://ch.nicovideo.jp/examplechannel/Blomaga', 'blomaga', { channel: 'examplechannel' }],
  [
    'https://ch.nicovideo.jp/examplechannel/Blomaga/ar1234567',
    'blomaga',
    { channel: 'examplechannel' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/examplechannel',
  'https://ch.nicovideo.jp/favicon.ico',
  'https://ch.nicovideo.jp/',
  'https://www.nicovideo.jp/user/12345',
  'https://example.com/',
  'not-a-url',
]

describe('niconico', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = niconico.feeds.readUrl(value)

      expect(niconico.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a video page', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel/video'

      expect(niconico.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video page with another rss value', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel/video?rss=atom'

      expect(niconico.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel'

      expect(niconico.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel/blomaga'

      expect(niconico.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video feed path without a channel', () => {
      const value = 'https://ch.nicovideo.jp/video?rss=2.0'

      expect(niconico.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video feed path on the www host of nicovideo.jp', () => {
      const value = 'https://www.nicovideo.jp/examplechannel/video?rss=2.0'

      expect(niconico.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/examplechannel/video?rss=2.0'

      expect(niconico.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel', () => {
      const value = { channel: 'examplechannel' }
      const expected = 'https://ch.nicovideo.jp/examplechannel/video?rss=2.0'

      expect(niconico.feeds.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should build the live feed of a channel', () => {
      const value = { channel: 'examplechannel' }
      const expected = 'https://ch.nicovideo.jp/examplechannel/live?rss=2.0'

      expect(niconico.feeds.getFeedUrl('live', { values: value })).toBe(expected)
    })

    it('should build the blog feed of a channel', () => {
      const value = { channel: 'examplechannel' }
      const expected = 'https://ch.nicovideo.jp/examplechannel/blomaga/nico/feed'

      expect(niconico.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the videos feed without a channel', () => {
      const value = {}

      expect(niconico.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should return undefined for the live feed without a channel', () => {
      const value = {}

      expect(niconico.feeds.getFeedUrl('live', { values: value })).toBeUndefined()
    })

    it('should return undefined for the blog feed without a channel', () => {
      const value = {}

      expect(niconico.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the live feed of a channel with its hint', () => {
      const value = { channel: 'examplechannel' }
      const expected: FeedEntry = {
        uri: 'https://ch.nicovideo.jp/examplechannel/live?rss=2.0',
        hint: { key: 'niconico:live' },
      }

      expect(niconico.feeds.getFeedEntry('live', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = niconico.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [niconico])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = niconico.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [niconico])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [niconico])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = niconico.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(niconico.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel/Live'
      const page = niconico.pages.readUrl(value)

      expect(page?.key).toBe('live')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = niconico.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
