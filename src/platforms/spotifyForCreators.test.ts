import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { spotifyForCreators } from './spotifyForCreators.js'

const feedClaimUrls = [
  'https://anchor.fm/s/1a2b3c4d/podcast/rss',
  'http://anchor.fm/s/1a2b3c4d/podcast/rss',
  'https://www.anchor.fm/s/1a2b3c4d/podcast/rss',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss?utm_source=newsletter',
  'https://anchor.fm/s/1a2b3c4d/podcast/rss?feed=all',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://anchor.fm/s/1a2b3c4d/podcast/rss/', 'https://anchor.fm/s/1a2b3c4d/podcast/rss'],
  ['http://anchor.fm/s/1a2b3c4d/podcast/rss', 'https://anchor.fm/s/1a2b3c4d/podcast/rss'],
  ['https://www.anchor.fm/s/1a2b3c4d/podcast/rss', 'https://anchor.fm/s/1a2b3c4d/podcast/rss'],
]

const feedMainUrls = ['https://anchor.fm/s/1a2b3c4d/podcast/rss']

const feedLeftAloneUrls = [
  'https://anchor.fm/1a2b3c4d/podcast/rss',
  'https://creators.spotify.com/pod/show/example',
  'https://example.com/s/1a2b3c4d/podcast/rss',
  'https://anchor.fm/s/1a2b3c4dp/podcast/rss',
]

const pageCases: Array<PageCase> = [
  ['https://creators.spotify.com/pod/show/example', 'show', { show: 'example' }],
  ['https://creators.spotify.com/pod/profile/example', 'show', { show: 'example' }],
  ['https://creators.spotify.com/pod/profile/example/', 'show', { show: 'example' }],
  [
    'https://creators.spotify.com/pod/profile/example/episodes/Episode-e2abcde',
    'show',
    { show: 'example' },
  ],
  ['https://anchor.fm/s/1a2b3c4d/podcast/rss', 'station', { stationId: '1a2b3c4d' }],
  ['https://anchor.fm/1a2b3c4d/podcast/rss', 'station', { stationId: '1a2b3c4d' }],
  ['https://creators.spotify.com/POD/Profile/example', 'show', { show: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://creators.spotify.com/',
  'https://example.com/pod/show/example',
  'https://creators.spotify.com/pod/profile/',
  'https://creators.spotify.com/pod/dashboard',
  'https://example.com/pod/profile/example',
  'https://example.com/',
  'not-a-url',
]

describe('spotifyForCreators', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the podcast hint of %s', (value) => {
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

      expect(spotifyForCreators.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a station id', () => {
      const value = {}

      expect(spotifyForCreators.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = { stationId: 'podcast' }

      expect(spotifyForCreators.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [spotifyForCreators])).toBe(expected)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expect(getMainFeedUrl(value, [spotifyForCreators])).toBe(value)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [spotifyForCreators])).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = 'http://anchor.fm/s/podcast/podcast/rss'

      expect(getMainFeedUrl(value, [spotifyForCreators])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = spotifyForCreators.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(spotifyForCreators.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://creators.spotify.com/Pod/show/example'
      const page = spotifyForCreators.pages.readUrl(value)

      expect(page?.key).toBe('show')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
