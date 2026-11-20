import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { nebula } from './nebula.js'

const claimedCases: Array<[string, FeedHint]> = [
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

const mainUrlCases: Array<[string, string]> = [
  [
    'http://rss.nebula.app/video/channels/alice-film-club.rss',
    'https://rss.nebula.app/video/channels/alice-film-club.rss',
  ],
  ['http://rss.nebula.app/video.rss', 'https://rss.nebula.app/video.rss'],
]

const leftAloneUrls = [
  'https://rss.nebula.app/video/channels/alice-film-club.rss',
  'https://rss.nebula.app/video/channels/bob-explores.rss?plus=true',
  'https://rss.nebula.app/video/categories/originals.rss',
  'https://rss.nebula.app/video/categories/technology.rss',
  'https://rss.nebula.app/video/categories/technology.rss?plus=true',
  'https://rss.nebula.app/video.rss',
  'https://rss.nebula.app/video.rss?plus=true',
  'https://rss.nebula.app/video/channels.rss',
  'https://nebula.tv/alice-film-club',
  'http://nebula.tv/video/channels/bob-explores.rss',
]

describe('nebula', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(nebula.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://nebula.tv/alice-film-club'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path on nebula.tv', () => {
      const value = 'https://nebula.tv/video/channels/bob-explores.rss'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the all videos feed path on www.nebula.tv', () => {
      const value = 'https://www.nebula.tv/video.rss'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed without its extension', () => {
      const value = 'https://rss.nebula.app/video/channels/alice-film-club'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under another section', () => {
      const value = 'https://rss.nebula.app/video/playlists/example.rss'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://rss.nebula.app/'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/video.rss'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the explore page in place of the channel', () => {
      const value = 'https://rss.nebula.app/video/channels/explore.rss'

      expect(nebula.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel', () => {
      const value = { slug: 'alice-film-club' }
      const expected = 'https://rss.nebula.app/video/channels/alice-film-club.rss'

      expect(nebula.feeds.getFeedUrl('videos', value)).toBe(expected)
    })

    it('should return undefined for the videos feed of the explore page as the channel', () => {
      const value = { slug: 'explore' }

      expect(nebula.feeds.getFeedUrl('videos', value)).toBeUndefined()
    })

    it('should return undefined for the videos feed without a slug', () => {
      const value = {}

      expect(nebula.feeds.getFeedUrl('videos', value)).toBeUndefined()
    })

    it('should build the Plus videos feed of a channel', () => {
      const value = { slug: 'alice-film-club' }
      const expected = 'https://rss.nebula.app/video/channels/alice-film-club.rss?plus=true'

      expect(nebula.feeds.getFeedUrl('videos-plus', value)).toBe(expected)
    })

    it('should return undefined for the Plus videos feed without a slug', () => {
      const value = {}

      expect(nebula.feeds.getFeedUrl('videos-plus', value)).toBeUndefined()
    })

    it('should build the Originals feed', () => {
      const expected = 'https://rss.nebula.app/video/categories/originals.rss'

      expect(nebula.feeds.getFeedUrl('originals')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'technology' }
      const expected = 'https://rss.nebula.app/video/categories/technology.rss'

      expect(nebula.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {}

      expect(nebula.feeds.getFeedUrl('category', value)).toBeUndefined()
    })

    it('should build the Plus feed of a category', () => {
      const value = { category: 'technology' }
      const expected = 'https://rss.nebula.app/video/categories/technology.rss?plus=true'

      expect(nebula.feeds.getFeedUrl('category-plus', value)).toBe(expected)
    })

    it('should build the all videos feed', () => {
      const expected = 'https://rss.nebula.app/video.rss'

      expect(nebula.feeds.getFeedUrl('videos-all')).toBe(expected)
    })

    it('should build the Plus all videos feed', () => {
      const expected = 'https://rss.nebula.app/video.rss?plus=true'

      expect(nebula.feeds.getFeedUrl('videos-all-plus')).toBe(expected)
    })

    it('should build the recently added channels feed', () => {
      const expected = 'https://rss.nebula.app/video/channels.rss'

      expect(nebula.feeds.getFeedUrl('channels')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Plus videos feed of a channel with its hint', () => {
      const value = { slug: 'alice-film-club' }
      const expected: FeedEntry = {
        uri: 'https://rss.nebula.app/video/channels/alice-film-club.rss?plus=true',
        hint: { key: 'nebula:videos-plus' },
      }

      expect(nebula.feeds.getFeedEntry('videos-plus', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [nebula])).toBe(expected)
    })

    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [nebula])).toBeUndefined()
    })

    it('should return undefined for the explore page in place of the channel over http', () => {
      const value = 'http://rss.nebula.app/video/channels/explore.rss'

      expect(getMainFeedUrl(value, [nebula])).toBeUndefined()
    })
  })
})
