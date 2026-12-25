import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { audioboom } from './audioboom.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://audioboom.com/channels/5016155.rss', { key: 'audioboom:podcast' }],
  ['http://audioboom.com/channels/5016155.rss', { key: 'audioboom:podcast' }],
  ['https://audioboom.com/playlists/12345.rss', { key: 'audioboom:playlist' }],
  ['https://audioboom.com/channels/5016155.rss?export_key=abc123', { key: 'audioboom:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.audioboom.com/channels/5050302.rss', { key: 'audioboom:podcast' }],
  ['http://www.audioboom.com/playlists/12345.rss', { key: 'audioboom:playlist' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://audioboom.com/channels/5016155.rss', 'http://audioboom.com/channels/5016155.rss'],
  [
    'https://audioboom.com/channels/5016155.rss?export_key=abc123',
    'https://audioboom.com/channels/5016155.rss',
  ],
  [
    'https://audioboom.com/playlists/12345.rss?export_key=abc123',
    'https://audioboom.com/playlists/12345.rss',
  ],
  [
    'https://audioboom.com/channels/5016155.rss?page=2',
    'https://audioboom.com/channels/5016155.rss?page=2',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.audioboom.com/channels/5050302.rss', 'https://audioboom.com/channels/5050302.rss'],
  ['http://www.audioboom.com/playlists/12345.rss', 'http://audioboom.com/playlists/12345.rss'],
]

describe('audioboom', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(audioboom, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://audioboom.com/channels/5016155'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist page', () => {
      const value = 'https://audioboom.com/playlists/12345'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel path under another extension', () => {
      const value = 'https://audioboom.com/channels/5016155.xml'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed extension with no id before it', () => {
      const value = 'https://audioboom.com/channels/.rss'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path outside channels and playlists', () => {
      const value = 'https://audioboom.com/posts/5016155.rss'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/channels/5016155.rss'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = 'https://audioboom.com/channels/5016155-daily-news.rss'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = 'https://audioboom.com/playlists/12345-best-of.rss'

      expect(audioboom.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(audioboom, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a channel', () => {
      const value = { channelId: '5016155' }
      const expected = 'https://audioboom.com/channels/5016155.rss'

      expect(audioboom.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the feed of a playlist', () => {
      const value = { playlistId: '12345' }
      const expected = 'https://audioboom.com/playlists/12345.rss'

      expect(audioboom.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = { channelId: '5016155-daily-news' }

      expect(audioboom.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = { playlistId: '12345-best-of' }

      expect(audioboom.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(audioboom, [value, expected], false)
    })

    it('should return undefined for a podcast feed with a trailing slash', () => {
      const value = 'http://www.audioboom.com/channels/5016155.rss/'

      expect(audioboom.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a channel page', () => {
      const value = 'http://www.audioboom.com/channels/5016155'

      expect(audioboom.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a channel id that is not digits', () => {
      const value = 'http://www.audioboom.com/channels/5016155-daily-news.rss'

      expect(audioboom.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a playlist id that is not digits', () => {
      const value = 'http://www.audioboom.com/playlists/12345-best-of.rss'

      expect(audioboom.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(audioboom, [value, expected], true)
      })
    })
  })
})
