import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { acast } from './acast.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.acast.com/public/shows/bob-sea-podcast', { key: 'acast:podcast' }],
  [
    'https://feeds.acast.com/public/shows/01234567-89ab-4cde-8f01-23456789abcd',
    { key: 'acast:podcast' },
  ],
  ['https://feeds.acast.com/public/shows/0123456789abcdef01234567', { key: 'acast:podcast' }],
  ['http://feeds.acast.com/public/shows/alicetravels', { key: 'acast:podcast' }],
  ['https://rss.acast.com/bobseapodcast', { key: 'acast:podcast' }],
  ['http://rss.acast.com/bobseapodcast', { key: 'acast:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://rss.acast.com/bobseapodcast', 'https://feeds.acast.com/public/shows/bobseapodcast'],
  ['http://rss.acast.com/bobseapodcast', 'http://feeds.acast.com/public/shows/bobseapodcast'],
  [
    'http://feeds.acast.com/public/shows/alicetravels',
    'http://feeds.acast.com/public/shows/alicetravels',
  ],
]

const feedLeftAloneUrls = ['https://feeds.acast.com/public/shows/alicetravels/']

describe('acast', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(acast, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://shows.acast.com/bob-sea-podcast'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the show list on the feed host', () => {
      const value = 'https://feeds.acast.com/public/shows'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://feeds.acast.com/public/shows/alicetravels/episodes'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug outside /public/shows on the feed host', () => {
      const value = 'https://feeds.acast.com/alicetravels'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the root of the legacy feed host', () => {
      const value = 'https://rss.acast.com/'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a feed on the legacy feed host', () => {
      const value = 'https://rss.acast.com/bobseapodcast/episode'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the show host', () => {
      const value = 'https://shows.acast.com/public/shows/alicetravels'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/public/shows/alicetravels'

      expect(acast.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { slug: 'bob-sea-podcast' }
      const expected = 'https://feeds.acast.com/public/shows/bob-sea-podcast'

      expect(acast.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { slug: 'bob-sea-podcast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.acast.com/public/shows/bob-sea-podcast',
        hint: { key: 'acast:podcast' },
      }

      expect(acast.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the show feed on feeds.acast.com and on rss.acast.com', () => {
      const value = { slug: 'bobseapodcast' }
      const expected: FeedSpellings = {
        uri: [
          'https://feeds.acast.com/public/shows/bobseapodcast',
          'https://rss.acast.com/bobseapodcast',
        ],
        hint: { key: 'acast:podcast' },
      }

      expect(acast.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(acast.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(acast, [value, expected], false)
    })

    it('should return undefined for a show feed with a trailing slash', () => {
      const value = 'https://rss.acast.com/bobseapodcast/'

      expect(acast.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://shows.acast.com/bob-sea-podcast'

      expect(acast.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
