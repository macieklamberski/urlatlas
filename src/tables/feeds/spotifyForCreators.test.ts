import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { spotifyForCreators } from './spotifyForCreators.js'

const feedClaimUrls = [
  'https://anchor.fm/s/1a2b3c4d/podcast/rss',
  'http://anchor.fm/s/1a2b3c4d/podcast/rss',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss?utm_source=newsletter',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss?feed=all',
]

const edgeFeedClaimUrls = ['https://www.anchor.fm/s/1a2b3c4d/podcast/rss']

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://anchor.fm/s/1a2b3c4d/podcast/rss', 'http://anchor.fm/s/1a2b3c4d/podcast/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://anchor.fm/s/1a2b3c4d/podcast/rss/', 'https://anchor.fm/s/1a2b3c4d/podcast/rss'],
  ['https://www.anchor.fm/s/1a2b3c4d/podcast/rss', 'https://anchor.fm/s/1a2b3c4d/podcast/rss'],
]

const feedLeftAloneUrls = [
  'https://anchor.fm/1a2b3c4d/podcast/rss',
  'https://creators.spotify.com/pod/show/example',
  'https://example.com/s/1a2b3c4d/podcast/rss',
  'https://anchor.fm/s/1a2b3c4dp/podcast/rss',
]

describe('spotifyForCreators', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the podcast hint of %s', (value) => {
      expectFeedHint(spotifyForCreators, [value, { key: 'spotify-for-creators:podcast' }], false)
    })

    it('should return undefined for the alternate link without /s/', () => {
      const value = 'https://anchor.fm/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a station path without /rss', () => {
      const value = 'https://anchor.fm/s/1a2b3c4d/podcast'

      expect(spotifyForCreators.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://anchor.fm/s/1a2b3c4d/podcast/rss/episodes'

      expect(spotifyForCreators.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://creators.spotify.com/pod/show/example'

      expect(spotifyForCreators.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://creators.spotify.com/s/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/s/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = 'https://anchor.fm/s/podcast/podcast/rss'

      expect(spotifyForCreators.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimUrls)('should return the podcast hint of %s', (value) => {
        expectFeedHint(spotifyForCreators, [value, { key: 'spotify-for-creators:podcast' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a station', () => {
      const value = { stationId: '1a2b3c4d' }
      const expected = 'https://anchor.fm/s/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = { stationId: 'podcast' }

      expect(spotifyForCreators.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(spotifyForCreators, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(spotifyForCreators.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = 'http://anchor.fm/s/podcast/podcast/rss'

      expect(spotifyForCreators.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(spotifyForCreators, [value, expected], true)
      })
    })
  })
})
