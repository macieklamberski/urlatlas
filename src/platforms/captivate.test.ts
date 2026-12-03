import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { captivate } from './captivate.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase, PlayerCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.captivate.fm/bobcast/', { key: 'captivate:podcast' }],
  ['https://feeds.captivate.fm/carol-podcast/', { key: 'captivate:podcast' }],
  ['http://feeds.captivate.fm/bobcast/', { key: 'captivate:podcast' }],
  ['https://bobcast.captivate.fm/feed', { key: 'captivate:podcast' }],
  ['https://carol-podcast.captivate.fm/feed', { key: 'captivate:podcast' }],
  ['http://bobcast.captivate.fm/feed', { key: 'captivate:podcast' }],
  ['https://feeds.captivate.fm/example/latest/', { key: 'captivate:latest' }],
  ['https://feeds.captivate.fm/n/example-network/', { key: 'captivate:network' }],
  ['http://feeds.captivate.fm/n/example-network/', { key: 'captivate:network' }],
  ['https://feeds.captivate.fm/example/season-1/', { key: 'captivate:collection' }],
  ['https://private.captivate.fm/abc123/def456', { key: 'captivate:private' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.captivate.fm/bobcast', { key: 'captivate:podcast' }],
  ['https://feeds.captivate.fm/example/latest', { key: 'captivate:latest' }],
  ['https://feeds.captivate.fm/example/season-1', { key: 'captivate:collection' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feeds.captivate.fm/bobcast/', 'https://feeds.captivate.fm/bobcast/'],
  ['http://feeds.captivate.fm/n/example-network/', 'https://feeds.captivate.fm/n/example-network/'],
  ['https://bobcast.captivate.fm/feed', 'https://feeds.captivate.fm/bobcast/'],
  ['http://bobcast.captivate.fm/feed', 'https://feeds.captivate.fm/bobcast/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds.captivate.fm/bobcast', 'https://feeds.captivate.fm/bobcast/'],
  ['https://feeds.captivate.fm/example/latest', 'https://feeds.captivate.fm/example/latest/'],
  ['https://feeds.captivate.fm/example/season-1', 'https://feeds.captivate.fm/example/season-1/'],
]

const pageCases: Array<PageCase> = [
  ['https://myshow.captivate.fm/', 'show', { slug: 'myshow' }],
  ['https://alice-podcast.captivate.fm', 'show', { slug: 'alice-podcast' }],
  ['http://alice-podcast.captivate.fm/', 'show', { slug: 'alice-podcast' }],
  ['https://alice-podcast.captivate.fm/listen', 'show', { slug: 'alice-podcast' }],
  ['https://alice-podcast.captivate.fm/episodes', 'show', { slug: 'alice-podcast' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice-podcast.captivate.fm/',
  'https://captivate.fm/',
  'https://captivate.fm',
  'https://www.captivate.fm/',
  'https://a.b.captivate.fm/',
  'https://example.com/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://player.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd',
    'episode',
    { id: '01234567-89ab-4cde-8f01-23456789abcd' },
  ],
  [
    'https://player.captivate.fm/show/01234567-89ab-4cde-8f01-23456789abcd',
    'show',
    { id: '01234567-89ab-4cde-8f01-23456789abcd' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://player.captivate.fm/episode/some-episode',
  'https://player.captivate.fm/collection/01234567-89ab-4cde-8f01-23456789abcd',
  'https://player.captivate.fm/media/01234567-89ab-4cde-8f01-23456789abcd/episode.mp3',
  'https://myshow.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd',
]

describe('captivate', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = captivate.feeds.readUrl(value)

      expect(captivate.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://bobcast.captivate.fm/'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another page of a show', () => {
      const value = 'https://bobcast.captivate.fm/episodes'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.captivate.fm/'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a collection feed', () => {
      const value = 'https://feeds.captivate.fm/example/season-1/extra/'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a private feed without a listener', () => {
      const value = 'https://private.captivate.fm/abc123'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for /feed on the apex', () => {
      const value = 'https://captivate.fm/feed'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for /feed on a host below a show host', () => {
      const value = 'https://blog.bobcast.captivate.fm/feed'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on another host', () => {
      const value = 'https://example.com/bobcast/'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for /feed on another host', () => {
      const value = 'https://example.com/feed'

      expect(captivate.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(captivate.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = { slug: 'bobcast' }
      const expected = 'https://feeds.captivate.fm/bobcast/'

      expect(captivate.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a slug', () => {
      const value = {}

      expect(captivate.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })

    it('should build the latest episode feed of a show', () => {
      const value = { slug: 'bobcast' }
      const expected = 'https://feeds.captivate.fm/bobcast/latest/'

      expect(captivate.feeds.getFeedUrl('latest', { values: value })).toBe(expected)
    })

    it('should build the feed of a network', () => {
      const value = { network: 'example-network' }
      const expected = 'https://feeds.captivate.fm/n/example-network/'

      expect(captivate.feeds.getFeedUrl('network', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = {
        slug: 'bobcast',
        collection: 'season-1',
      }
      const expected = 'https://feeds.captivate.fm/bobcast/season-1/'

      expect(captivate.feeds.getFeedUrl('collection', { values: value })).toBe(expected)
    })

    it('should return undefined for the collection feed without a collection', () => {
      const value = { slug: 'bobcast' }

      expect(captivate.feeds.getFeedUrl('collection', { values: value })).toBeUndefined()
    })

    it('should build the feed of a show on feeds.captivate.fm for a page on the show host', () => {
      const value = 'https://bobcast.captivate.fm/'
      const params = { slug: 'bobcast' }
      const expected = 'https://feeds.captivate.fm/bobcast/'
      const pageFeeds = captivate.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the latest episode feed of a show with its hint', () => {
      const value = { slug: 'bobcast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.captivate.fm/bobcast/latest/',
        hint: { key: 'captivate:latest' },
      }

      expect(captivate.feeds.getFeedEntry('latest', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on feeds.captivate.fm alone without a page', () => {
      const value = { slug: 'bobcast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.captivate.fm/bobcast/',
        hint: { key: 'captivate:podcast' },
      }

      expect(captivate.feeds.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should return the podcast feed on feeds.captivate.fm and on the show host of a page', () => {
      const value = 'https://bobcast.captivate.fm/'
      const params = { slug: 'bobcast' }
      const expected: FeedSpellings = {
        uri: ['https://feeds.captivate.fm/bobcast/', 'https://bobcast.captivate.fm/feed'],
        hint: { key: 'captivate:podcast' },
      }
      const pageFeeds = captivate.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = captivate.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [captivate])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://feeds.captivate.fm/bobcast/'

      expect(getMainFeedUrl(value, [captivate])).toBe(value)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://bobcast.captivate.fm/'

      expect(getMainFeedUrl(value, [captivate])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [captivate])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = captivate.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(captivate.pages.readUrl(value)).toBeUndefined()
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      const player: UrlMatch<string, UrlRow> | undefined = captivate.embeds.readUrl(value)

      expect(player?.key).toBe(key)
      expect(player?.values).toEqual(params)
      expect(player?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(captivate.embeds.readUrl(value)).toBeUndefined()
    })

    it('should build the player of an episode', () => {
      const value = { id: '01234567-89ab-4cde-8f01-23456789abcd' }
      const expected = 'https://player.captivate.fm/episode/01234567-89ab-4cde-8f01-23456789abcd'

      expect(captivate.embeds.buildUrl('episode', value)).toBe(expected)
    })

    it('should return undefined for an id that is no uuid', () => {
      const value = { id: 'some-episode' }

      expect(captivate.embeds.buildUrl('show', value)).toBeUndefined()
    })
  })
})
