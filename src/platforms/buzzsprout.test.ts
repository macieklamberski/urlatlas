import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { buzzsprout } from './buzzsprout.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['http://rss.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['https://feeds.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['https://buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://rss.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
  ['https://feeds.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
  ['https://buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
]

const pageCases: Array<PageCase> = [
  ['https://www.buzzsprout.com/1765577', 'podcast', { podcastId: '1765577' }],
  ['https://www.buzzsprout.com/1765577/episodes/some-episode', 'podcast', { podcastId: '1765577' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://buzzsprout.com/1765577', 'podcast', { podcastId: '1765577' }],
]

const refusedPageValues: Array<string> = [
  'https://www.buzzsprout.com/features',
  'https://example.com/1765577',
  'https://buzzsprout.com',
  'https://example.com',
  'https://example.com/',
  'https://www.buzzsprout.com/',
  'https://www.buzzsprout.com/about',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://www.buzzsprout.com/1765577/12345678-some-episode?client_source=small_player&iframe=true',
    'episode',
    { podcastId: '1765577', episodeId: '12345678', slug: 'some-episode' },
  ],
  [
    'https://www.buzzsprout.com/1765577/12345678?iframe=true',
    'episode',
    { podcastId: '1765577', episodeId: '12345678' },
  ],
  [
    'https://www.buzzsprout.com/1765577/episodes/12345678',
    'episode',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1765577', episodeId: '12345678' },
  ],
  [
    'https://www.buzzsprout.com/1765577/12345678-some-episode.js?container_id=player&player=small',
    'episode',
    {
      scheme: 'https',
      host: 'www.buzzsprout.com',
      podcastId: '1765577',
      episodeId: '12345678',
      slug: 'some-episode',
    },
  ],
  [
    'https://buzzsprout.com/1765577/12345678.js',
    'episode',
    { scheme: 'https', host: 'buzzsprout.com', podcastId: '1765577', episodeId: '12345678' },
  ],
  [
    'https://www.buzzsprout.com/1765577.js?container_id=player&player=large',
    'show',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1765577' },
  ],
  [
    'https://www.buzzsprout.com/1765577.js?player=large&tags=bonus',
    'show',
    { scheme: 'https', host: 'www.buzzsprout.com', podcastId: '1765577', tags: 'bonus' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.buzzsprout.com/1765577/12345678-some-episode.mp3',
  'https://www.buzzsprout.com/1765577/about',
  'https://www.buzzsprout.com/1765577',
  'https://example.com/1765577/12345678',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.buzzsprout.com/1765577/episodes/12345678',
    'https://www.buzzsprout.com/1765577/12345678?iframe=true',
  ],
  [
    'https://www.buzzsprout.com/1765577.js?container_id=player&player=large&tags=bonus',
    'https://www.buzzsprout.com/1765577?iframe=true&tags=bonus',
  ],
]

describe('buzzsprout', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = buzzsprout.feeds.readUrl(value)

      expect(buzzsprout.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.buzzsprout.com/12345'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id without .rss on the feed host', () => {
      const value = 'https://rss.buzzsprout.com/12345'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an .rss path below a podcast id', () => {
      const value = 'https://rss.buzzsprout.com/12345/episodes.rss'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the podcast id', () => {
      const value = 'https://rss.buzzsprout.com/my-show.rss'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://rss.buzzsprout.com/'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/12345.rss'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(buzzsprout.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { podcastId: '12345' }
      const expected = 'https://rss.buzzsprout.com/12345.rss'

      expect(buzzsprout.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed of a word in place of the podcast id', () => {
      const value = { podcastId: 'my-show' }

      expect(buzzsprout.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should return undefined for the podcast feed without a podcast id', () => {
      const value = {}

      expect(buzzsprout.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a podcast with its hint', () => {
      const value = { podcastId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://rss.buzzsprout.com/12345.rss',
        hint: { key: 'buzzsprout:podcast' },
      }

      expect(buzzsprout.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on the rss, the feeds and the apex host', () => {
      const value = { podcastId: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://rss.buzzsprout.com/12345.rss',
          'https://feeds.buzzsprout.com/12345.rss',
          'https://buzzsprout.com/12345.rss',
        ],
        hint: { key: 'buzzsprout:podcast' },
      }

      expect(buzzsprout.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = buzzsprout.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [buzzsprout])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://rss.buzzsprout.com/12345.rss'

      expect(getMainFeedUrl(value, [buzzsprout])).toBe(value)
    })

    it('should return undefined for a word in place of the podcast id', () => {
      const value = 'https://feeds.buzzsprout.com/my-show.rss'

      expect(getMainFeedUrl(value, [buzzsprout])).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.buzzsprout.com/12345'

      expect(getMainFeedUrl(value, [buzzsprout])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [buzzsprout])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = buzzsprout.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(buzzsprout.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = buzzsprout.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      const player: UrlMatch<string, UrlRow> | undefined = buzzsprout.embeds.readUrl(value)

      expect(player?.key).toBe(key)
      expect(player?.values).toEqual(params)
      expect(player?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(buzzsprout.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = buzzsprout.embeds.readUrl(value)

      expect(buzzsprout.embeds.getMainUrl(value)).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should build the player of an episode', () => {
      const value = {
        podcastId: '1765577',
        episodeId: '12345678',
      }
      const expected = 'https://www.buzzsprout.com/1765577/12345678?iframe=true'

      expect(buzzsprout.embeds.buildUrl('episode', value)).toBe(expected)
    })

    it('should build the player of a show', () => {
      const value = { podcastId: '1765577' }
      const expected = 'https://www.buzzsprout.com/1765577?iframe=true'

      expect(buzzsprout.embeds.buildUrl('show', value)).toBe(expected)
    })

    it('should build the player of a show by its tags', () => {
      const value = {
        podcastId: '1765577',
        tags: 'bonus',
      }
      const expected = 'https://www.buzzsprout.com/1765577?iframe=true&tags=bonus'

      expect(buzzsprout.embeds.buildUrl('show', value)).toBe(expected)
    })

    it('should return undefined for an episode id that is not digits', () => {
      const value = {
        podcastId: '1765577',
        episodeId: 'about',
      }

      expect(buzzsprout.embeds.buildUrl('episode', value)).toBeUndefined()
    })
  })
})
