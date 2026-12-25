import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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
    'http://ch.nicovideo.jp/examplechannel/video?rss=2.0',
  ],
  [
    'http://ch.nicovideo.jp/examplechannel/live?rss=2.0',
    'http://ch.nicovideo.jp/examplechannel/live?rss=2.0',
  ],
  [
    'http://ch.nicovideo.jp/examplechannel/blomaga/nico/feed',
    'http://ch.nicovideo.jp/examplechannel/blomaga/nico/feed',
  ],
]

const feedMainUrls = [
  'https://ch.nicovideo.jp/examplechannel/video?rss=2.0',
  'https://ch.nicovideo.jp/examplechannel/live?rss=2.0',
]

const feedLeftAloneUrls = [
  'https://ch.nicovideo.jp/examplechannel/live/?rss=2.0',
  'https://ch.nicovideo.jp/examplechannel/blomaga/nico/feed/',
  'http://ch.nicovideo.jp/examplechannel/video',
  'http://ch.nicovideo.jp/examplechannel/video?rss=atom',
]

describe('niconico', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(niconico, [value, expected], false)
    })

    it('should return undefined for a video page', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel/video'

      expect(niconico.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video page with another rss value', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel/video?rss=atom'

      expect(niconico.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel'

      expect(niconico.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://ch.nicovideo.jp/examplechannel/blomaga'

      expect(niconico.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video feed path without a channel', () => {
      const value = 'https://ch.nicovideo.jp/video?rss=2.0'

      expect(niconico.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a video feed path on the www host of nicovideo.jp', () => {
      const value = 'https://www.nicovideo.jp/examplechannel/video?rss=2.0'

      expect(niconico.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/examplechannel/video?rss=2.0'

      expect(niconico.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel', () => {
      const value = { channel: 'examplechannel' }
      const expected = 'https://ch.nicovideo.jp/examplechannel/video?rss=2.0'

      expect(niconico.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should build the live feed of a channel', () => {
      const value = { channel: 'examplechannel' }
      const expected = 'https://ch.nicovideo.jp/examplechannel/live?rss=2.0'

      expect(niconico.getFeedUrl('live', { values: value })).toBe(expected)
    })

    it('should build the blog feed of a channel', () => {
      const value = { channel: 'examplechannel' }
      const expected = 'https://ch.nicovideo.jp/examplechannel/blomaga/nico/feed'

      expect(niconico.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the live feed of a channel with its hint', () => {
      const value = { channel: 'examplechannel' }
      const expected: FeedEntry = {
        uri: 'https://ch.nicovideo.jp/examplechannel/live?rss=2.0',
        hint: { key: 'niconico:live' },
      }

      expect(niconico.getFeedEntry('live', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(niconico, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(niconico, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(niconico.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
