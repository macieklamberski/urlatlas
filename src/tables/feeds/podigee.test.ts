import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

const feedMainUrls = ['http://alice.podigee.io/feed/mp3']

const feedUnchangedValues: Array<string> = ['http://example.com/feed/mp3']

describe('podigee', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(podigee, [value, expected], false)
    })

    it('should return undefined for a page of a show', () => {
      const value = 'https://alice.podigee.io/episodes'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path without an encoding', () => {
      const value = 'https://alice.podigee.io/feed'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an encoding no row lists', () => {
      const value = 'https://alice.podigee.io/feed/flac'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a further feed without an encoding', () => {
      const value = 'https://alice.podigee.io/feeds/new_feed_12345'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a further feed in an encoding no row lists', () => {
      const value = 'https://alice.podigee.io/feeds/new_feed_12345/flac'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed of a network', () => {
      const value = 'https://alice.network.podigee.io/feed/mp3'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://podigee.io/feed/mp3'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.podigee.io/feed/mp3'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a show on its own domain', () => {
      const value = 'https://example.com/feed/mp3'

      expect(podigee.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(podigee, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = 'https://alice.podigee.io/episodes'
      const expected = 'https://alice.podigee.io/feed/mp3'
      const pageFeeds = podigee.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should keep the scheme of a show opened over http', () => {
      const value = 'http://alice.podigee.io/'
      const expected = 'http://alice.podigee.io/feed/mp3'
      const pageFeeds = podigee.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the podcast feed of a show on its own domain', () => {
      const value = 'https://example.com/episodes'
      const expected = 'https://example.com/feed/mp3'
      const pageFeeds = podigee.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })

    it('should build the aac feed for the podcast in another encoding', () => {
      const value = 'https://alice.podigee.io/episodes'
      const expected = 'https://alice.podigee.io/feed/aac'
      const pageFeeds = podigee.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast-encoding')).toBe(expected)
    })

    it('should build a further feed of a show', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new_feed_12345' }
      const expected = 'https://alice.podigee.io/feeds/new_feed_12345/mp3'
      const pageFeeds = podigee.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed', { values: params })).toBe(expected)
    })

    it('should build the aac feed for a further feed in another encoding', () => {
      const value = 'https://alice.podigee.io/episodes'
      const params = { feed: 'new_feed_12345' }
      const expected = 'https://alice.podigee.io/feeds/new_feed_12345/aac'
      const pageFeeds = podigee.forSite(value)

      expect(pageFeeds?.getFeedUrl('feed-encoding', { values: params })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a show with its hint', () => {
      const value = 'https://alice.podigee.io/'
      const expected: FeedEntry = {
        uri: 'https://alice.podigee.io/feed/mp3',
        hint: { key: 'podigee:podcast' },
      }
      const pageFeeds = podigee.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(podigee, [value, value], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(podigee.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
