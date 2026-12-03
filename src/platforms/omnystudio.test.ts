import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { omnystudio } from './omnystudio.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://omny.fm/shows/example-show/playlists/podcast.rss', { key: 'omnystudio:show' }],
  ['http://omny.fm/shows/example-show/playlists/podcast.rss', { key: 'omnystudio:show' }],
  [
    'https://omny.fm/shows/example-show/playlists/podcast.rss?accessToken=example',
    { key: 'omnystudio:show' },
  ],
  [
    'https://omny.fm/shows/example-show/playlists/example-playlist.rss',
    { key: 'omnystudio:playlist' },
  ],
  [
    'https://www.omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss',
    { key: 'omnystudio:show' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.omny.fm/shows/example-show/playlists/podcast.rss', { key: 'omnystudio:show' }],
  [
    'https://omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss',
    { key: 'omnystudio:show' },
  ],
  [
    'https://omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss?accessToken=example',
    { key: 'omnystudio:show' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://omny.fm/shows/example-show/playlists/podcast.rss',
    'https://omny.fm/shows/example-show/playlists/podcast.rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.omny.fm/shows/example-show/playlists/podcast.rss',
    'https://omny.fm/shows/example-show/playlists/podcast.rss',
  ],
]

const feedLeftAloneUrls = ['https://omny.fm/shows/example-show/playlists/podcast.rss/']

const pageCases: Array<PageCase> = [
  ['https://omny.fm/shows/example-show', 'show', { show: 'example-show' }],
  [
    'https://omny.fm/shows/example-show/playlists/example-playlist',
    'playlist',
    { show: 'example-show', playlist: 'example-playlist' },
  ],
  ['https://omny.fm/shows/example-show/playlists/podcast', 'show', { show: 'example-show' }],
  ['https://omny.fm/shows/example-show/playlists', 'show', { show: 'example-show' }],
  ['https://omny.fm/shows/example-show/an-episode', 'show', { show: 'example-show' }],
  ['http://omny.fm/shows/example-show', 'show', { show: 'example-show' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.omny.fm/shows/example-show', 'show', { show: 'example-show' }],
]

const refusedPageValues: Array<string> = [
  'https://omny.fm/',
  'https://example.com/shows/example-show',
  'not-a-url',
]

describe('omnystudio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = omnystudio.feeds.readUrl(value)

      expect(omnystudio.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://omny.fm/shows/example-show'

      expect(omnystudio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the page of the show playlist without the rss suffix', () => {
      const value = 'https://omny.fm/shows/example-show/playlists/podcast'

      expect(omnystudio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist page', () => {
      const value = 'https://omny.fm/shows/example-show/playlists/example-playlist'

      expect(omnystudio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss file outside the playlists of a show', () => {
      const value = 'https://omny.fm/shows/example-show/example-playlist.rss'

      expect(omnystudio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file of a playlist on the content host', () => {
      const value =
        'https://www.omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/other.rss'

      expect(omnystudio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show feed path on another host', () => {
      const value = 'https://example.com/shows/example-show/playlists/podcast.rss'

      expect(omnystudio.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show feed with its route in another letter case', () => {
      const value = 'https://omny.fm/Shows/example-show/playlists/podcast.rss'

      expect(omnystudio.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(omnystudio.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { show: 'example-show' }
      const expected = 'https://omny.fm/shows/example-show/playlists/podcast.rss'

      expect(omnystudio.feeds.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should build the feed of a playlist', () => {
      const value = {
        show: 'example-show',
        playlist: 'example-playlist',
      }
      const expected = 'https://omny.fm/shows/example-show/playlists/example-playlist.rss'

      expect(omnystudio.feeds.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should return undefined for the show feed without a show', () => {
      const value = {}

      expect(omnystudio.feeds.getFeedUrl('show', { values: value })).toBeUndefined()
    })

    it('should return undefined for the playlist feed without a playlist', () => {
      const value = { show: 'example-show' }

      expect(omnystudio.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed on omny.fm alone, as a show names no content host ids', () => {
      const value = { show: 'example-show' }
      const expected: FeedEntry = {
        uri: 'https://omny.fm/shows/example-show/playlists/podcast.rss',
        hint: { key: 'omnystudio:show' },
      }

      expect(omnystudio.feeds.getFeedSpellings('show', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [omnystudio])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = omnystudio.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [omnystudio])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://omny.fm/shows/example-show/playlists/podcast.rss'

      expect(getMainFeedUrl(value, [omnystudio])).toBe(value)
    })

    it('should keep a playlist feed already on its main URL', () => {
      const value = 'https://omny.fm/shows/example-show/playlists/example-playlist.rss'

      expect(getMainFeedUrl(value, [omnystudio])).toBe(value)
    })

    it('should keep a feed on the content host, which names no show', () => {
      const value =
        'https://www.omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss'

      expect(getMainFeedUrl(value, [omnystudio])).toBe(value)
    })

    it('should write a feed on the content host without www as its main URL', () => {
      const value =
        'https://omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss'
      const expected =
        'https://www.omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss'

      expect(getMainFeedUrl(value, [omnystudio])).toBe(expected)
    })

    it('should return undefined for a show feed path on another host', () => {
      const value = 'http://example.com/shows/example-show/playlists/podcast.rss'

      expect(getMainFeedUrl(value, [omnystudio])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [omnystudio])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://omny.fm/Shows/example-show'
      const expected = 'show'
      const page = omnystudio.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = omnystudio.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(omnystudio.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = omnystudio.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
