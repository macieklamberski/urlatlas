import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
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
  ['http://hearthis.at/alice/podcast/', 'http://hearthis.at/alice/podcast/'],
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
  ['http://hearthis.at/set/12345-67890/podcast/', 'http://hearthis.at/set/12345-67890/podcast/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://hearthis.at/alice/podcast', 'https://hearthis.at/alice/podcast/'],
  ['http://www.hearthis.at/alice/podcast.xml', 'http://hearthis.at/alice/podcast/'],
  ['http://www.hearthis.at/alice/podcast/', 'http://hearthis.at/alice/podcast/'],
  ['https://www.hearthis.at/alice/rss/', 'https://hearthis.at/alice/rss/'],
  ['http://www.hearthis.at/new_tracks.rss', 'http://hearthis.at/new_tracks.rss'],
]

const feedLeftAloneUrls = ['https://hearthis.at/alice/', 'https://example.com/alice/podcast/']

describe('hearthis', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hearthis, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://hearthis.at/alice/'

      expect(hearthis.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a set page', () => {
      const value = 'https://hearthis.at/set/12345-67890/'

      expect(hearthis.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for two segments after the set feed', () => {
      const value = 'https://hearthis.at/set/12345-67890/podcast/feed/extra/'

      expect(hearthis.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path below a user', () => {
      const value = 'https://hearthis.at/alice/atom/'

      expect(hearthis.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/podcast/'

      expect(hearthis.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(hearthis, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the new tracks feed', () => {
      const expected = 'https://hearthis.at/new_tracks.rss'

      expect(hearthis.getFeedUrl('new-tracks')).toBe(expected)
    })

    it('should build the tracks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://hearthis.at/alice/podcast/'

      expect(hearthis.getFeedUrl('tracks', { values: value })).toBe(expected)
    })

    it('should build the track list feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://hearthis.at/alice/rss/'

      expect(hearthis.getFeedUrl('track-list', { values: value })).toBe(expected)
    })

    it('should build the feed of a set', () => {
      const value = { setId: '12345-67890' }
      const expected = 'https://hearthis.at/set/12345-67890/podcast/'

      expect(hearthis.getFeedUrl('set', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the tracks feed under podcast/ and under podcast.xml', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://hearthis.at/alice/podcast/', 'https://hearthis.at/alice/podcast.xml'],
        hint: { key: 'hearthis:tracks' },
      }

      expect(hearthis.getFeedSpellings('tracks', { values: value })).toEqual(expected)
    })

    it('should return only the main set feed without a spelling', () => {
      const value = { setId: '12345-67890' }
      const expected: FeedEntry = {
        uri: 'https://hearthis.at/set/12345-67890/podcast/',
        hint: { key: 'hearthis:set' },
      }

      expect(hearthis.getFeedSpellings('set', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(hearthis, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(hearthis.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(hearthis, [value, expected], true)
      })
    })
  })
})
