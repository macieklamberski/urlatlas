import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { podigee } from './podigee.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.podigee.io/feed/mp3', { key: 'podigee:podcast' }],
  ['http://alice.podigee.io/feed/mp3', { key: 'podigee:podcast' }],
  ['https://alice.podigee.io/feed/mp3?source=itunes', { key: 'podigee:podcast' }],
  ['https://alice.podigee.io/feed/mp3?auth=abc123', { key: 'podigee:podcast' }],
  ['https://alice.podigee.io/feed/aac', { key: 'podigee:podcast-encoding' }],
  ['https://alice.podigee.io/feed/opus', { key: 'podigee:podcast-encoding' }],
  ['https://alice.podigee.io/feed/vorbis', { key: 'podigee:podcast-encoding' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/mp3', { key: 'podigee:feed' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/aac', { key: 'podigee:feed-encoding' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/opus', { key: 'podigee:feed-encoding' }],
  ['https://alice.podigee.io/feeds/new_feed_12345/vorbis', { key: 'podigee:feed-encoding' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.podigee.io/feed/mp3/', { key: 'podigee:podcast' }],
]

const feedMainUrls = [
  'https://alice.podigee.io/feed/mp3',
  'http://alice.podigee.io/feed/mp3',
  'https://alice.podigee.io/feed/aac',
  'https://alice.podigee.io/feeds/new_feed_12345/mp3',
  'https://alice.podigee.io/feeds/new_feed_12345/opus',
]

const feedUnchangedValues: Array<string> = ['http://example.com/feed/mp3']

const pageCases: Array<PageCase> = [
  ['https://alice.podigee.io/', 'podcast', { host: 'alice.podigee.io', scheme: 'https' }],
  [
    'https://alice.podigee.io/2024/01/post',
    'podcast',
    { host: 'alice.podigee.io', scheme: 'https' },
  ],
  ['http://alice.podigee.io/', 'podcast', { host: 'alice.podigee.io', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.podigee.io/',
  'https://podigee.io/',
  'https://www.podigee.io/',
  'https://a.b.podigee.io/',
  'https://example.com/',
  'not-a-url',
]

describe('podigee', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = podigee.feeds.readUrl(value)

      expect(podigee.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a page of a show', () => {
      const value = 'https://alice.podigee.io/episodes'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without an encoding', () => {
      const value = 'https://alice.podigee.io/feed'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an encoding no row lists', () => {
      const value = 'https://alice.podigee.io/feed/flac'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a further feed without an encoding', () => {
      const value = 'https://alice.podigee.io/feeds/new_feed_12345'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a further feed in an encoding no row lists', () => {
      const value = 'https://alice.podigee.io/feeds/new_feed_12345/flac'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed of a network', () => {
      const value = 'https://alice.network.podigee.io/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://podigee.io/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.podigee.io/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a show on its own domain', () => {
      const value = 'https://example.com/feed/mp3'

      expect(podigee.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(podigee.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = 'https://alice.podigee.io/episodes'
      const expected = 'https://alice.podigee.io/feed/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of a show opened over http', () => {
      const value = 'http://alice.podigee.io/'
      const expected = 'http://alice.podigee.io/feed/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the podcast feed of a show on its own domain', () => {
      const value = 'https://example.com/episodes'
      const expected = 'https://example.com/feed/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the aac feed for the podcast in another encoding', () => {
      const value = 'https://alice.podigee.io/episodes'
      const expected = 'https://alice.podigee.io/feed/aac'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast-encoding')).toBe(expected)
    })

    it('should build a further feed of a show', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new_feed_12345' }
      const expected = 'https://alice.podigee.io/feeds/new_feed_12345/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed', { values: params })).toBe(expected)
    })

    it('should encode a further feed name', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new feed/1' }
      const expected = 'https://alice.podigee.io/feeds/new%20feed%2F1/mp3'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed', { values: params })).toBe(expected)
    })

    it('should return undefined for a further feed without its name', () => {
      const value = 'https://alice.podigee.io/episodes'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed')).toBeUndefined()
    })

    it('should build the aac feed for a further feed in another encoding', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new_feed_12345' }
      const expected = 'https://alice.podigee.io/feeds/new_feed_12345/aac'
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed-encoding', { values: params })).toBe(expected)
    })

    it('should return undefined without the page of a show', () => {
      const value = 'podcast'

      expect(podigee.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a show with its hint', () => {
      const value = 'https://alice.podigee.io/'
      const expected: FeedEntry = {
        uri: 'https://alice.podigee.io/feed/mp3',
        hint: { key: 'podigee:podcast' },
      }
      const pageFeeds = podigee.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = podigee.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [podigee])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [podigee])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = podigee.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(podigee.pages.readUrl(value)).toBeUndefined()
    })
  })
})
