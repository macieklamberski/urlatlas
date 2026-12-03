import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { hearthis } from './hearthis.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://hearthis.at/new_tracks.rss', { key: 'hearthis:new-tracks' }],
  ['https://hearthis.at/alice/podcast/', { key: 'hearthis:tracks' }],
  ['https://hearthis.at/alice/podcast.xml', { key: 'hearthis:tracks' }],
  ['https://hearthis.at/alice/rss/', { key: 'hearthis:track-list' }],
  ['https://hearthis.at/set/12345-67890/podcast/', { key: 'hearthis:set' }],
  ['https://hearthis.at/set/12345-67890/podcast/feed/', { key: 'hearthis:set' }],
  ['https://hearthis.at/set/12345-67890/podcast/.rss/', { key: 'hearthis:set' }],
  ['https://hearthis.at/set/12345-67890/podcast/rss.xml/', { key: 'hearthis:set' }],
  ['https://hearthis.at/set/12345-67890/podcast/rss/', { key: 'hearthis:set' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.hearthis.at/new_tracks.rss', { key: 'hearthis:new-tracks' }],
  ['https://hearthis.at/alice/podcast', { key: 'hearthis:tracks' }],
  ['http://www.hearthis.at/alice/podcast/', { key: 'hearthis:tracks' }],
  ['http://www.hearthis.at/alice/podcast', { key: 'hearthis:tracks' }],
  ['http://www.hearthis.at/alice/rss', { key: 'hearthis:track-list' }],
  ['http://www.hearthis.at/set/12345-67890/podcast', { key: 'hearthis:set' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://hearthis.at/alice/podcast.xml', 'https://hearthis.at/alice/podcast/'],
  ['http://hearthis.at/alice/podcast/', 'https://hearthis.at/alice/podcast/'],
  [
    'https://hearthis.at/set/12345-67890/podcast/feed/',
    'https://hearthis.at/set/12345-67890/podcast/',
  ],
  [
    'https://hearthis.at/set/12345-67890/podcast/.rss/',
    'https://hearthis.at/set/12345-67890/podcast/',
  ],
  [
    'https://hearthis.at/set/12345-67890/podcast/rss.xml/',
    'https://hearthis.at/set/12345-67890/podcast/',
  ],
  ['http://hearthis.at/set/12345-67890/podcast/', 'https://hearthis.at/set/12345-67890/podcast/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://hearthis.at/alice/podcast', 'https://hearthis.at/alice/podcast/'],
  ['http://www.hearthis.at/alice/podcast.xml', 'https://hearthis.at/alice/podcast/'],
  ['http://www.hearthis.at/alice/podcast/', 'https://hearthis.at/alice/podcast/'],
  ['https://www.hearthis.at/alice/rss/', 'https://hearthis.at/alice/rss/'],
  ['http://www.hearthis.at/new_tracks.rss', 'https://hearthis.at/new_tracks.rss'],
]

const feedMainUrls = [
  'https://hearthis.at/alice/podcast/',
  'https://hearthis.at/alice/rss/',
  'https://hearthis.at/new_tracks.rss',
  'https://hearthis.at/set/12345-67890/podcast/',
]

const feedLeftAloneUrls = ['https://hearthis.at/alice/', 'https://example.com/alice/podcast/']

const pageCases: Array<PageCase> = [
  ['https://hearthis.at/djname/', 'profile', { username: 'djname' }],
  ['https://hearthis.at/alice-smith', 'profile', { username: 'alice-smith' }],
  ['https://hearthis.at/alice-smith/some-track', 'profile', { username: 'alice-smith' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.hearthis.at/user', 'profile', { username: 'user' }],
]

const refusedPageValues: Array<string> = [
  'https://hearthis.at/',
  'https://example.com/',
  'https://hearthis.at',
  'https://example.com',
  'not-a-url',
]

describe('hearthis', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = hearthis.feeds.readUrl(value)

      expect(hearthis.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://hearthis.at/alice/'

      expect(hearthis.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a set page', () => {
      const value = 'https://hearthis.at/set/12345-67890/'

      expect(hearthis.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for two segments after the set feed', () => {
      const value = 'https://hearthis.at/set/12345-67890/podcast/feed/extra/'

      expect(hearthis.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path below a user', () => {
      const value = 'https://hearthis.at/alice/atom/'

      expect(hearthis.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/podcast/'

      expect(hearthis.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(hearthis.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the new tracks feed', () => {
      const expected = 'https://hearthis.at/new_tracks.rss'

      expect(hearthis.feeds.getFeedUrl('new-tracks')).toBe(expected)
    })

    it('should build the tracks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://hearthis.at/alice/podcast/'

      expect(hearthis.feeds.getFeedUrl('tracks', { values: value })).toBe(expected)
    })

    it('should build the track list feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://hearthis.at/alice/rss/'

      expect(hearthis.feeds.getFeedUrl('track-list', { values: value })).toBe(expected)
    })

    it('should build the feed of a set', () => {
      const value = { setId: '12345-67890' }
      const expected = 'https://hearthis.at/set/12345-67890/podcast/'

      expect(hearthis.feeds.getFeedUrl('set', { values: value })).toBe(expected)
    })

    it('should encode a space in the username', () => {
      const value = { username: 'dj alice' }
      const expected = 'https://hearthis.at/dj%20alice/podcast/'

      expect(hearthis.feeds.getFeedUrl('tracks', { values: value })).toBe(expected)
    })

    it('should return undefined for the tracks feed without a username', () => {
      const value = {}

      expect(hearthis.feeds.getFeedUrl('tracks', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the tracks feed under podcast/ and under podcast.xml', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://hearthis.at/alice/podcast/', 'https://hearthis.at/alice/podcast.xml'],
        hint: { key: 'hearthis:tracks' },
      }

      expect(hearthis.feeds.getFeedSpellings('tracks', { values: value })).toEqual(expected)
    })

    it('should return only the main set feed without a spelling', () => {
      const value = { setId: '12345-67890' }
      const expected: FeedEntry = {
        uri: 'https://hearthis.at/set/12345-67890/podcast/',
        hint: { key: 'hearthis:set' },
      }

      expect(hearthis.feeds.getFeedSpellings('set', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = hearthis.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hearthis])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = hearthis.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hearthis])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [hearthis])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [hearthis])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = hearthis.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hearthis.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = hearthis.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
