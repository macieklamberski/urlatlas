import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ivoox } from './ivoox.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['http://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://feeds.ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://ivoox.com/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/en/example_fg_f12345_filtro_1.xml', { key: 'ivoox:podcast' }],
  ['https://www.ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['http://www.ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['https://ivoox.com/en/feed_fl_12345_1.xml', { key: 'ivoox:group' }],
  ['https://www.ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml', { key: 'ivoox:playlist' }],
  ['https://ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml', { key: 'ivoox:playlist' }],
]

const unknownLocaleValues: Array<string> = [
  'https://www.ivoox.com/xx/feed_fl_12345_1.xml',
  'https://www.ivoox.com/xx/example_fg_f12345_filtro_1.xml',
  'https://www.ivoox.com/xx/itunes-feed_fp_12345-_24062013_1.xml',
]

const mainUrlCases: Array<[string, string]> = [
  [
    'https://feeds.ivoox.com/example_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'https://www.ivoox.com/example_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'https://ivoox.com/example_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'https://www.ivoox.com/es/podcast-historia_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  [
    'http://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
    'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  ],
  ['http://www.ivoox.com/en/feed_fl_12345_1.xml', 'https://www.ivoox.com/en/feed_fl_12345_1.xml'],
  ['https://ivoox.com/en/feed_fl_12345_1.xml', 'https://www.ivoox.com/en/feed_fl_12345_1.xml'],
  [
    'https://ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml',
    'https://www.ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml',
  ],
]

const mainValues: Array<string> = [
  'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
  'https://www.ivoox.com/en/feed_fl_12345_1.xml',
  'https://www.ivoox.com/en/itunes-feed_fp_12345-_24062013_1.xml',
]

describe('ivoox', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(ivoox.feeds.getFeedHint(value)).toEqual(expected)
    })

    it.each(unknownLocaleValues)('should return undefined for unknown locale %s', (value) => {
      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed without a locale', () => {
      const value = 'https://www.ivoox.com/feed_fl_12345_1.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group feed on the feed host', () => {
      const value = 'https://feeds.ivoox.com/en/feed_fl_12345_1.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast feed under another filter', () => {
      const value = 'https://feeds.ivoox.com/feed_fg_f12345_filtro_2.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.ivoox.com/podcast-example_sq_f12345_1.html'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/feed_fg_f12345_filtro_1.xml'

      expect(ivoox.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [ivoox])).toBe(expected)
    })

    it.each(mainValues)('should return undefined for the main URL %s', (value) => {
      expect(getMainFeedUrl(value, [ivoox])).toBeUndefined()
    })

    it('should return undefined for a podcast feed under a code that names no locale', () => {
      const value = 'https://www.ivoox.com/xx/example_fg_f12345_filtro_1.xml'

      expect(getMainFeedUrl(value, [ivoox])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed on the feed host', () => {
      const value = ivoox.feeds.getFeedUrl('podcast', { podcastId: '12345' })
      const expected = 'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml'

      expect(value).toBe(expected)
    })

    it('should build the group feed under its locale', () => {
      const value = ivoox.feeds.getFeedUrl('group', {
        locale: 'en',
        groupId: '12345',
        page: '1',
      })
      const expected = 'https://www.ivoox.com/en/feed_fl_12345_1.xml'

      expect(value).toBe(expected)
    })

    it('should build the playlist feed under its locale', () => {
      const value = ivoox.feeds.getFeedUrl('playlist', {
        locale: 'es',
        playlistId: '12345',
        date: '24062013',
        page: '1',
      })
      const expected = 'https://www.ivoox.com/es/itunes-feed_fp_12345-_24062013_1.xml'

      expect(value).toBe(expected)
    })

    it('should return undefined for a group feed under a code that names no locale', () => {
      const value = ivoox.feeds.getFeedUrl('group', {
        locale: 'xx',
        groupId: '12345',
        page: '1',
      })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a playlist feed under a code that names no locale', () => {
      const value = ivoox.feeds.getFeedUrl('playlist', {
        locale: 'xx',
        playlistId: '12345',
        date: '24062013',
        page: '1',
      })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a group feed without a page', () => {
      const value = ivoox.feeds.getFeedUrl('group', {
        locale: 'en',
        groupId: '12345',
      })

      expect(value).toBeUndefined()
    })

    it('should return undefined for a podcast feed without an id', () => {
      const value = ivoox.feeds.getFeedUrl('podcast')

      expect(value).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should list only the feed host spelling of a podcast known by its id', () => {
      const value = ivoox.feeds.getFeedSpellings('podcast', { podcastId: '12345' })
      const expected: FeedEntry = {
        uri: 'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
        hint: { key: 'ivoox:podcast' },
      }

      expect(value).toEqual(expected)
    })

    it('should list the slug spellings of a podcast known by its slug and locale', () => {
      const value = ivoox.feeds.getFeedSpellings('podcast', {
        podcastId: '12345',
        slug: 'example',
        locale: 'en',
      })
      const expected: FeedEntry = {
        uri: [
          'https://feeds.ivoox.com/feed_fg_f12345_filtro_1.xml',
          'https://feeds.ivoox.com/example_fg_f12345_filtro_1.xml',
          'https://www.ivoox.com/example_fg_f12345_filtro_1.xml',
          'https://www.ivoox.com/en/example_fg_f12345_filtro_1.xml',
        ],
        hint: { key: 'ivoox:podcast' },
      }

      expect(value).toEqual(expected)
    })
  })
})
