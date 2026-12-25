import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { captivate } from './captivate.js'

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
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.captivate.fm/bobcast', { key: 'captivate:podcast' }],
  ['https://feeds.captivate.fm/example/latest', { key: 'captivate:latest' }],
  ['https://feeds.captivate.fm/example/season-1', { key: 'captivate:collection' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://feeds.captivate.fm/bobcast/', 'http://feeds.captivate.fm/bobcast/'],
  ['http://feeds.captivate.fm/n/example-network/', 'http://feeds.captivate.fm/n/example-network/'],
  ['https://bobcast.captivate.fm/feed', 'https://feeds.captivate.fm/bobcast/'],
  ['http://bobcast.captivate.fm/feed', 'http://feeds.captivate.fm/bobcast/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://feeds.captivate.fm/bobcast', 'https://feeds.captivate.fm/bobcast/'],
  ['https://feeds.captivate.fm/example/latest', 'https://feeds.captivate.fm/example/latest/'],
  ['https://feeds.captivate.fm/example/season-1', 'https://feeds.captivate.fm/example/season-1/'],
]

describe('captivate', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(captivate, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://bobcast.captivate.fm/'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another page of a show', () => {
      const value = 'https://bobcast.captivate.fm/episodes'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.captivate.fm/'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a collection feed', () => {
      const value = 'https://feeds.captivate.fm/example/season-1/extra/'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a private feed of a listener', () => {
      const value = 'https://private.captivate.fm/abc123/def456'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for /feed on the apex', () => {
      const value = 'https://captivate.fm/feed'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for /feed on a host below a show host', () => {
      const value = 'https://blog.bobcast.captivate.fm/feed'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on another host', () => {
      const value = 'https://example.com/bobcast/'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for /feed on another host', () => {
      const value = 'https://example.com/feed'

      expect(captivate.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(captivate, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show', () => {
      const value = { slug: 'bobcast' }
      const expected = 'https://feeds.captivate.fm/bobcast/'

      expect(captivate.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the latest episode feed of a show', () => {
      const value = { slug: 'bobcast' }
      const expected = 'https://feeds.captivate.fm/bobcast/latest/'

      expect(captivate.getFeedUrl('latest', { values: value })).toBe(expected)
    })

    it('should build the feed of a network', () => {
      const value = { network: 'example-network' }
      const expected = 'https://feeds.captivate.fm/n/example-network/'

      expect(captivate.getFeedUrl('network', { values: value })).toBe(expected)
    })

    it('should build the feed of a collection', () => {
      const value = {
        slug: 'bobcast',
        collection: 'season-1',
      }
      const expected = 'https://feeds.captivate.fm/bobcast/season-1/'

      expect(captivate.getFeedUrl('collection', { values: value })).toBe(expected)
    })

    it('should build the feed of a show on feeds.captivate.fm for a page on the show host', () => {
      const value = 'https://bobcast.captivate.fm/'
      const params = { slug: 'bobcast' }
      const expected = 'https://feeds.captivate.fm/bobcast/'
      const pageFeeds = captivate.forSite(value)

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

      expect(captivate.getFeedEntry('latest', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on feeds.captivate.fm and on its own host', () => {
      const value = { slug: 'bobcast' }
      const expected: FeedSpellings = {
        uri: ['https://feeds.captivate.fm/bobcast/', 'https://bobcast.captivate.fm/feed'],
        hint: { key: 'captivate:podcast' },
      }

      expect(captivate.getFeedSpellings('podcast', { values: value })).toEqual(expected)
    })

    it('should return the podcast feed on feeds.captivate.fm and on the show host of a page', () => {
      const value = 'https://bobcast.captivate.fm/'
      const params = { slug: 'bobcast' }
      const expected: FeedSpellings = {
        uri: ['https://feeds.captivate.fm/bobcast/', 'https://bobcast.captivate.fm/feed'],
        hint: { key: 'captivate:podcast' },
      }
      const pageFeeds = captivate.forSite(value)

      expect(pageFeeds?.getFeedSpellings('podcast', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(captivate, [value, expected], false)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://bobcast.captivate.fm/'

      expect(captivate.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(captivate, [value, expected], true)
      })
    })
  })
})
