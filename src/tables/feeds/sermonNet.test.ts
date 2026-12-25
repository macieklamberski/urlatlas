import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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
  'http://example.sermon.net/rss/sermons/audio',
  'http://example.sermon.net/rss',
]

const feedLeftAloneUrls = ['https://example.sermon.net/main/sermons', 'https://example.com/rss']

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.sermon.net/rss/', 'https://example.sermon.net/rss'],
]

describe('sermonNet', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(sermonNet, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://example.sermon.net/main/sermons'

      expect(sermonNet.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church home', () => {
      const value = 'https://example.sermon.net/'

      expect(sermonNet.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a media kind no row lists', () => {
      const value = 'https://example.sermon.net/rss/sermons/text'

      expect(sermonNet.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church feed path on the www host', () => {
      const value = 'https://www.sermon.net/rss'

      expect(sermonNet.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church feed path on the apex', () => {
      const value = 'https://sermon.net/rss'

      expect(sermonNet.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the church feed path on a nested subdomain', () => {
      const value = 'https://blog.example.sermon.net/rss'

      expect(sermonNet.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(sermonNet.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(sermonNet, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the audio feed of the channel a channel page names', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons/audio'
      const pageFeeds = sermonNet.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel', { values: params })).toBe(expected)
    })

    it('should build the all-media feed of a channel', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons'
      const pageFeeds = sermonNet.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-media', { values: params })).toBe(expected)
    })

    it('should build the video feed of a channel', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons/video'
      const pageFeeds = sermonNet.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-video', { values: params })).toBe(expected)
    })

    it('should build the audio and PDF feed of a channel', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const params = { channel: 'sermons' }
      const expected = 'https://example.sermon.net/rss/sermons/audio_pdf'
      const pageFeeds = sermonNet.forSite(value)

      expect(pageFeeds?.getFeedUrl('channel-audio-pdf', { values: params })).toBe(expected)
    })

    it('should build the church feed', () => {
      const value = 'https://example.sermon.net/main/sermons'
      const expected = 'https://example.sermon.net/rss'
      const pageFeeds = sermonNet.forSite(value)

      expect(pageFeeds?.getFeedUrl('church')).toBe(expected)
    })

    it('should keep the scheme of an http church page', () => {
      const value = 'http://example.sermon.net/'
      const expected = 'http://example.sermon.net/rss'
      const pageFeeds = sermonNet.forSite(value)

      expect(pageFeeds?.getFeedUrl('church')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the church feed with its hint', () => {
      const value = 'https://example.sermon.net/'
      const expected: FeedEntry = {
        uri: 'https://example.sermon.net/rss',
        hint: { key: 'sermon-net:church' },
      }
      const pageFeeds = sermonNet.forSite(value)

      expect(pageFeeds?.getFeedEntry('church')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(sermonNet, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(sermonNet, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(sermonNet.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(sermonNet, [value, expected], true)
      })
    })
  })
})
