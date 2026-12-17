import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectSchemeRead } from './cases.js'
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
  ['https://podcasters.spotify.com/pod/show/example', 'show', { show: 'example' }],
  ['https://podcasters.spotify.com/pod/profile/example', 'show', { show: 'example' }],
  ['https://anchor.fm/example', 'show', { show: 'example' }],
  ['https://anchor.fm/example/episodes/Episode-e2abcde', 'show', { show: 'example' }],
  ['https://anchor.fm/s/1a2b3c4d/podcast/rss', 'station', { stationId: '1a2b3c4d' }],
  ['https://anchor.fm/1a2b3c4d/podcast/rss', 'station', { stationId: '1a2b3c4d' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://anchor.fm/example', 'https://creators.spotify.com/pod/show/example'],
  [
    'https://podcasters.spotify.com/pod/show/example',
    'https://creators.spotify.com/pod/show/example',
  ],
  [
    'https://podcasters.spotify.com/pod/profile/example',
    'https://creators.spotify.com/pod/show/example',
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://creators.spotify.com/POD/Profile/example', 'show', { show: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://creators.spotify.com/',
  'https://podcasters.spotify.com/',
  'https://anchor.fm/',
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
      expectFeedHint(spotifyForCreators, [value, { key: 'spotify-for-creators:podcast' }], false)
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
      expectMainFeedUrl(spotifyForCreators, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(spotifyForCreators, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [spotifyForCreators])).toBeUndefined()
    })

    it('should return undefined for a station id that starts with no hex digit', () => {
      const value = 'http://anchor.fm/s/podcast/podcast/rss'

      expect(getMainFeedUrl(value, [spotifyForCreators])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(spotifyForCreators, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(spotifyForCreators.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(spotifyForCreators.pages.readUrl(value)).toBeUndefined()
    })

    it.each(pageMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(spotifyForCreators.pages, [value, expected], false)
    })

    it('should own the retired podcasters.spotify.com host', () => {
      const value = 'https://podcasters.spotify.com/pod/show/example'

      expect(spotifyForCreators.isOwnHost(value)).toBe(true)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://creators.spotify.com/Pod/show/example'
      const page = spotifyForCreators.pages.readUrl(value)

      expect(page?.key).toBe('show')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(spotifyForCreators.pages, [value, key, params], true)
      })
    })
  })
})
