import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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
    'http://omny.fm/shows/example-show/playlists/podcast.rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.omny.fm/shows/example-show/playlists/podcast.rss',
    'https://omny.fm/shows/example-show/playlists/podcast.rss',
  ],
]

const feedLeftAloneUrls = ['https://omny.fm/shows/example-show/playlists/podcast.rss/']

describe('omnystudio', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(omnystudio, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://omny.fm/shows/example-show'

      expect(omnystudio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the page of the show playlist without the rss suffix', () => {
      const value = 'https://omny.fm/shows/example-show/playlists/podcast'

      expect(omnystudio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist page', () => {
      const value = 'https://omny.fm/shows/example-show/playlists/example-playlist'

      expect(omnystudio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss file outside the playlists of a show', () => {
      const value = 'https://omny.fm/shows/example-show/example-playlist.rss'

      expect(omnystudio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file of a playlist on the content host', () => {
      const value =
        'https://www.omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/other.rss'

      expect(omnystudio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show feed path on another host', () => {
      const value = 'https://example.com/shows/example-show/playlists/podcast.rss'

      expect(omnystudio.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show feed with its route in another letter case', () => {
      const value = 'https://omny.fm/Shows/example-show/playlists/podcast.rss'

      expect(omnystudio.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(omnystudio, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { show: 'example-show' }
      const expected = 'https://omny.fm/shows/example-show/playlists/podcast.rss'

      expect(omnystudio.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should build the feed of a playlist', () => {
      const value = {
        show: 'example-show',
        playlist: 'example-playlist',
      }
      const expected = 'https://omny.fm/shows/example-show/playlists/example-playlist.rss'

      expect(omnystudio.getFeedUrl('playlist', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed on omny.fm alone, as a show names no content host ids', () => {
      const value = { show: 'example-show' }
      const expected: FeedEntry = {
        uri: 'https://omny.fm/shows/example-show/playlists/podcast.rss',
        hint: { key: 'omnystudio:show' },
      }

      expect(omnystudio.getFeedSpellings('show', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(omnystudio.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(omnystudio, [value, expected], false)
    })

    it('should keep a feed on the content host, which names no show', () => {
      const value =
        'https://www.omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss'

      expect(omnystudio.getMainFeedUrl(value)).toBe(value)
    })

    it('should write a feed on the content host without www as its main URL', () => {
      const value =
        'https://omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss'
      const expected =
        'https://www.omnycontent.com/d/playlist/11111111-aaaa-4bbb-8ccc-111111111111/22222222-aaaa-4bbb-8ccc-222222222222/33333333-aaaa-4bbb-8ccc-333333333333/podcast.rss'

      expect(omnystudio.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a show feed path on another host', () => {
      const value = 'http://example.com/shows/example-show/playlists/podcast.rss'

      expect(omnystudio.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(omnystudio, [value, expected], true)
      })
    })
  })
})
