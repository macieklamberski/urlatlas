import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry, FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
    'https://rss.nebula.app/video/channels/alice-film-club.rss',
  ],
  ['http://rss.nebula.app/video.rss', 'https://rss.nebula.app/video.rss'],
]

const feedMainUrls = [
  'https://rss.nebula.app/video/channels/alice-film-club.rss',
  'https://rss.nebula.app/video/channels/bob-explores.rss?plus=true',
  'https://rss.nebula.app/video/categories/originals.rss',
  'https://rss.nebula.app/video/categories/technology.rss',
  'https://rss.nebula.app/video/categories/technology.rss?plus=true',
  'https://rss.nebula.app/video.rss',
  'https://rss.nebula.app/video.rss?plus=true',
  'https://rss.nebula.app/video/channels.rss',
]

const feedLeftAloneUrls = [
  'https://nebula.tv/alice-film-club',
  'http://nebula.tv/video/channels/bob-explores.rss',
]

const pageCases: Array<PageCase> = [
  ['https://nebula.tv/alicescience', 'channel', { slug: 'alicescience' }],
  ['https://nebula.tv/alicescience/videos/some-video', 'channel', { slug: 'alicescience' }],
  ['https://nebula.tv/', 'explore', {}],
  ['https://nebula.tv/videos', 'explore', {}],
  ['https://nebula.tv/videos/alicescience-why-ships-float', 'explore', {}],
  ['https://nebula.tv/explore?category=Science', 'explore', { category: 'Science' }],
  ['https://nebula.tv', 'explore', {}],
  ['https://nebula.tv/explore', 'explore', {}],
  ['https://nebula.tv/explore/podcasts', 'explore', {}],
  ['https://nebula.tv/videos?category=technology', 'explore', { category: 'technology' }],
  [
    'https://nebula.tv/explore/videos?category=science%2Ftech',
    'explore',
    { category: 'science/tech' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.nebula.tv/alicescience', 'channel', { slug: 'alicescience' }],
  ['https://nebula.tv/Explore', 'explore', {}],
  ['https://nebula.tv/Videos', 'explore', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/alicescience',
  'https://example.com',
  'not-a-url',
]

describe('nebula', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = nebula.feeds.readUrl(value)

      expect(nebula.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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
  })

  describe('getFeedUrl', () => {
    it('should build the videos feed of a channel', () => {
      const value = { slug: 'alice-film-club' }
      const expected = 'https://rss.nebula.app/video/channels/alice-film-club.rss'

      expect(nebula.feeds.getFeedUrl('videos', { values: value })).toBe(expected)
    })

    it('should return undefined for the videos feed without a slug', () => {
      const value = {}

      expect(nebula.feeds.getFeedUrl('videos', { values: value })).toBeUndefined()
    })

    it('should build the Plus videos feed of a channel', () => {
      const value = { slug: 'alice-film-club' }
      const expected = 'https://rss.nebula.app/video/channels/alice-film-club.rss?plus=true'

      expect(nebula.feeds.getFeedUrl('videos-plus', { values: value })).toBe(expected)
    })

    it('should return undefined for the Plus videos feed without a slug', () => {
      const value = {}

      expect(nebula.feeds.getFeedUrl('videos-plus', { values: value })).toBeUndefined()
    })

    it('should build the Originals feed', () => {
      const expected = 'https://rss.nebula.app/video/categories/originals.rss'

      expect(nebula.feeds.getFeedUrl('originals')).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = { category: 'technology' }
      const expected = 'https://rss.nebula.app/video/categories/technology.rss'

      expect(nebula.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {}

      expect(nebula.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })

    it('should build the Plus feed of a category', () => {
      const value = { category: 'technology' }
      const expected = 'https://rss.nebula.app/video/categories/technology.rss?plus=true'

      expect(nebula.feeds.getFeedUrl('category-plus', { values: value })).toBe(expected)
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

      expect(nebula.feeds.getFeedEntry('videos-plus', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = nebula.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [nebula])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = nebula.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [nebula])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [nebula])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = nebula.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(nebula.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://nebula.tv/Videos'
      const page = nebula.pages.readUrl(value)

      expect(page?.key).toBe('explore')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = nebula.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should build the content API URL of a channel with its pointer', () => {
      const value = { slug: 'realengineering' }
      const expected: FaviconEntry = {
        uri: 'https://content.api.nebula.app/content/realengineering/',
        key: 'api',
        pointers: ['/images/avatar/src'],
      }

      expect(nebula.favicons.getFaviconEntry('api', { values: value })).toEqual(expected)
    })
  })
})
