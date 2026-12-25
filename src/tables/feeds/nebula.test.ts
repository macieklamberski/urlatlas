import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { nebula } from './nebula.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.nebula.app/video/channels/alice-film-club.rss', { key: 'nebula:videos' }],
  ['http://rss.nebula.app/video/channels/alice-film-club.rss', { key: 'nebula:videos' }],
  [
    'https://rss.nebula.app/video/channels/bob-explores.rss?plus=true',
    { key: 'nebula:videos-plus' },
  ],
  ['https://rss.nebula.app/video/categories/originals.rss', { key: 'nebula:originals' }],
  ['https://rss.nebula.app/video/categories/technology.rss', { key: 'nebula:category' }],
  [
    'https://rss.nebula.app/video/categories/technology.rss?plus=true',
    { key: 'nebula:category-plus' },
  ],
  ['https://rss.nebula.app/video.rss', { key: 'nebula:videos-all' }],
  ['https://rss.nebula.app/video.rss?plus=true', { key: 'nebula:videos-all-plus' }],
  ['https://rss.nebula.app/video/channels.rss', { key: 'nebula:channels' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://rss.nebula.app/video/channels/alice-film-club.rss',
    'http://rss.nebula.app/video/channels/alice-film-club.rss',
  ],
  ['http://rss.nebula.app/video.rss', 'http://rss.nebula.app/video.rss'],
]

const feedMainUrls = [
  'https://rss.nebula.app/video/channels/bob-explores.rss?plus=true',
  'https://rss.nebula.app/video/categories/technology.rss?plus=true',
  'https://rss.nebula.app/video.rss?plus=true',
]

const feedLeftAloneUrls = [
  'https://nebula.tv/alice-film-club',
  'http://nebula.tv/video/channels/bob-explores.rss',
]

describe('nebula', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(nebula, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://nebula.tv/alice-film-club'

      expect(nebula.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path on nebula.tv', () => {
      const value = 'https://nebula.tv/video/channels/bob-explores.rss'

      expect(nebula.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the all videos feed path on www.nebula.tv', () => {
      const value = 'https://www.nebula.tv/video.rss'

      expect(nebula.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed without its extension', () => {
      const value = 'https://rss.nebula.app/video/channels/alice-film-club'

      expect(nebula.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under another section', () => {
      const value = 'https://rss.nebula.app/video/playlists/example.rss'

      expect(nebula.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://rss.nebula.app/'

      expect(nebula.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/video.rss'

      expect(nebula.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel', () => {
      const value = { slug: 'alice-film-club' }
      const expected = 'https://rss.nebula.app/video/channels/alice-film-club.rss'

      expect(nebula.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should build the Plus videos feed of a channel', () => {
      const value = { slug: 'alice-film-club' }
      const expected = 'https://rss.nebula.app/video/channels/alice-film-club.rss?plus=true'

      expect(nebula.getFeedUrl('videos-plus', { values: value })).toBe(expected)
    })

    it('should build the Originals feed', () => {
      const expected = 'https://rss.nebula.app/video/categories/originals.rss'

      expect(nebula.getFeedUrl('originals')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'technology' }
      const expected = 'https://rss.nebula.app/video/categories/technology.rss'

      expect(nebula.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the Plus feed of a category', () => {
      const value = { category: 'technology' }
      const expected = 'https://rss.nebula.app/video/categories/technology.rss?plus=true'

      expect(nebula.getFeedUrl('category-plus', { values: value })).toBe(expected)
    })

    it('should build the all videos feed', () => {
      const expected = 'https://rss.nebula.app/video.rss'

      expect(nebula.getFeedUrl('videos-all')).toBe(expected)
    })

    it('should build the Plus all videos feed', () => {
      const expected = 'https://rss.nebula.app/video.rss?plus=true'

      expect(nebula.getFeedUrl('videos-all-plus')).toBe(expected)
    })

    it('should build the recently added channels feed', () => {
      const expected = 'https://rss.nebula.app/video/channels.rss'

      expect(nebula.getFeedUrl('channels')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Plus videos feed of a channel with its hint', () => {
      const value = { slug: 'alice-film-club' }
      const expected: FeedEntry = {
        uri: 'https://rss.nebula.app/video/channels/alice-film-club.rss?plus=true',
        hint: { key: 'nebula:videos-plus' },
      }

      expect(nebula.getFeedEntry('videos-plus', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(nebula, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(nebula, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(nebula.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
