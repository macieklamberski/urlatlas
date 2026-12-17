import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { acast } from './acast.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectSchemeRead } from './cases.js'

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

const pageCases: Array<PageCase> = [
  ['https://shows.acast.com/my-show', 'show', { slug: 'my-show' }],
  ['https://play.acast.com/s/my-show', 'show', { slug: 'my-show' }],
  ['https://embed.acast.com/my-show', 'show', { slug: 'my-show' }],
  [
    'https://embed.acast.com/$/e6282aaf-1856-5081-9647-61ca6e74ad82/reimagining-urban-planning',
    'show',
    { slug: 'e6282aaf-1856-5081-9647-61ca6e74ad82' },
  ],
  [
    'https://player.acast.com/5cd07163ad694b18367aeb03/episodes/homebrew-6',
    'show',
    { slug: '5cd07163ad694b18367aeb03' },
  ],
  ['https://shows.acast.com/my-dad-wrote-a-porno', 'show', { slug: 'my-dad-wrote-a-porno' }],
  ['https://play.acast.com/s/my-dad-wrote-a-porno', 'show', { slug: 'my-dad-wrote-a-porno' }],
  ['https://embed.acast.com/my-dad-wrote-a-porno', 'show', { slug: 'my-dad-wrote-a-porno' }],
  [
    'https://shows.acast.com/my-dad-wrote-a-porno/some-episode',
    'show',
    { slug: 'my-dad-wrote-a-porno' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://embed.acast.com/$',
  'https://shows.acast.com/',
  'https://example.com/my-show',
  'https://shows.acast.com',
  'https://acast.com/show',
  'https://example.com',
  'https://example.com/',
  'https://play.acast.com/s',
  'not-a-url',
]

describe('acast', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(acast, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://shows.acast.com/bob-sea-podcast'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the show list on the feed host', () => {
      const value = 'https://feeds.acast.com/public/shows'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://feeds.acast.com/public/shows/alicetravels/episodes'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a slug outside /public/shows on the feed host', () => {
      const value = 'https://feeds.acast.com/alicetravels'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the root of the legacy feed host', () => {
      const value = 'https://rss.acast.com/'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a feed on the legacy feed host', () => {
      const value = 'https://rss.acast.com/bobseapodcast/episode'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the show host', () => {
      const value = 'https://shows.acast.com/public/shows/alicetravels'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/public/shows/alicetravels'

      expect(acast.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { slug: 'bob-sea-podcast' }
      const expected = 'https://feeds.acast.com/public/shows/bob-sea-podcast'

      expect(acast.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should encode a space in a slug', () => {
      const value = { slug: 'bob sea' }
      const expected = 'https://feeds.acast.com/public/shows/bob%20sea'

      expect(acast.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the show feed without a slug', () => {
      const value = {}

      expect(acast.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { slug: 'bob-sea-podcast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.acast.com/public/shows/bob-sea-podcast',
        hint: { key: 'acast:podcast' },
      }

      expect(acast.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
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

      expect(acast.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [acast])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(acast, [value, expected], false)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://feeds.acast.com/public/shows/alicetravels'

      expect(getMainFeedUrl(value, [acast])).toBe(value)
    })

    it('should return undefined for a show feed with a trailing slash', () => {
      const value = 'https://rss.acast.com/bobseapodcast/'

      expect(getMainFeedUrl(value, [acast])).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://shows.acast.com/bob-sea-podcast'

      expect(getMainFeedUrl(value, [acast])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(acast.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(acast.pages.readUrl(value)).toBeUndefined()
    })
  })
})
