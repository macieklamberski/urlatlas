import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { spotifyForCreators } from './spotifyForCreators.js'

const claimedUrls = [
  'https://anchor.fm/s/1a2b3c4d/podcast/rss',
  'http://anchor.fm/s/1a2b3c4d/podcast/rss',
  'https://www.anchor.fm/s/1a2b3c4d/podcast/rss',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss/',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss?utm_source=newsletter',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss?feed=all',
  'https://anchor.fm/s/1a2b3c4dp/podcast/rss',
]

const mainUrlCases: Array<[string, string]> = [
  ['http://anchor.fm/s/1a2b3c4d/podcast/rss', 'https://anchor.fm/s/1a2b3c4d/podcast/rss'],
  ['https://www.anchor.fm/s/1a2b3c4d/podcast/rss', 'https://anchor.fm/s/1a2b3c4d/podcast/rss'],
]

const leftAloneUrls = [
  'https://anchor.fm/s/1a2b3c4d/podcast/rss',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss/',
  'https://anchor.fm/1a2b3c4d/podcast/rss',
  'https://creators.spotify.com/pod/show/example',
  'https://example.com/s/1a2b3c4d/podcast/rss',
]

describe('spotifyForCreators', () => {
  describe('getFeedHint', () => {
    it.each(claimedUrls)('should return the podcast hint of %s', (value) => {
      const expected = { key: 'spotify-for-creators:podcast' }

      expect(spotifyForCreators.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the alternate link without /s/', () => {
      const value = 'https://anchor.fm/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a station path without /rss', () => {
      const value = 'https://anchor.fm/s/1a2b3c4d/podcast'

      expect(spotifyForCreators.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://anchor.fm/s/1a2b3c4d/podcast/rss/episodes'

      expect(spotifyForCreators.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://creators.spotify.com/pod/show/example'

      expect(spotifyForCreators.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://creators.spotify.com/s/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/s/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = 'https://anchor.fm/s/podcast/podcast/rss'

      expect(spotifyForCreators.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a station', () => {
      const value = { stationId: '1a2b3c4d' }
      const expected = 'https://anchor.fm/s/1a2b3c4d/podcast/rss'

      expect(spotifyForCreators.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should return undefined for the podcast feed without a station id', () => {
      const value = {}

      expect(spotifyForCreators.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = { stationId: 'podcast' }

      expect(spotifyForCreators.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [spotifyForCreators])).toBe(expected)
    })

    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [spotifyForCreators])).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = 'http://anchor.fm/s/podcast/podcast/rss'

      expect(getMainFeedUrl(value, [spotifyForCreators])).toBeUndefined()
    })
  })
})
