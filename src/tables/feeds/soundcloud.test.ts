import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { soundcloud } from './soundcloud.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
    { key: 'soundcloud:tracks' },
  ],
  ['https://feeds.soundcloud.com/users/soundcloud:users:12345', { key: 'soundcloud:tracks' }],
  [
    'http://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
    { key: 'soundcloud:tracks' },
  ],
  [
    'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss?before=67890',
    { key: 'soundcloud:tracks' },
  ],
  [
    'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss',
    { key: 'soundcloud:playlist' },
  ],
  ['https://feeds.soundcloud.com/playlists/soundcloud:sets:12345', { key: 'soundcloud:playlist' }],
  [
    'https://feeds.soundcloud.com/playlists/soundcloud:playlists:12345/sounds.rss',
    { key: 'soundcloud:playlist' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://feeds.soundcloud.com/users/soundcloud:users:12345',
    'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
  ],
  [
    'http://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
    'http://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
  ],
  [
    'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345',
    'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss',
  ],
  [
    'https://feeds.soundcloud.com/playlists/soundcloud:playlists:12345/sounds.rss',
    'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss',
  ],
]

describe('soundcloud', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(soundcloud, [value, expected], false)
    })

    it('should return undefined for a user feed with a word in place of the id', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:alice/sounds.rss'

      expect(soundcloud.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed with a word before the id', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:alice:12345/sounds.rss'

      expect(soundcloud.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed with a word in place of the id', () => {
      const value = 'https://feeds.soundcloud.com/playlists/soundcloud:sets:alice/sounds.rss'

      expect(soundcloud.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path under another file name', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:12345/tracks.rss'

      expect(soundcloud.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://soundcloud.com/alice'

      expect(soundcloud.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://soundcloud.com/users/soundcloud:users:12345/sounds.rss'

      expect(soundcloud.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/users/soundcloud:users:12345/sounds.rss'

      expect(soundcloud.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the tracks feed of a user id', () => {
      const value = { userId: '12345' }
      const expected = 'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss'

      expect(soundcloud.getFeedUrl('tracks', { values: value })).toBe(expected)
    })

    it('should return undefined for the tracks feed of a word in place of the id', () => {
      const value = { userId: 'alice' }

      expect(soundcloud.getFeedUrl('tracks', { values: value })).toBeUndefined()
    })

    it('should build the feed of a playlist id', () => {
      const value = { playlistId: '12345' }
      const expected = 'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss'

      expect(soundcloud.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should return undefined for the playlist feed of a word in place of the id', () => {
      const value = { playlistId: 'summer' }

      expect(soundcloud.getFeedUrl('playlist', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the tracks feed with and without sounds.rss', () => {
      const value = { userId: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
          'https://feeds.soundcloud.com/users/soundcloud:users:12345',
        ],
        hint: { key: 'soundcloud:tracks' },
      }

      expect(soundcloud.getFeedSpellings('tracks', { values: value })).toEqual(expected)
    })

    it('should return the playlist feed under sets and under playlists', () => {
      const value = { playlistId: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss',
          'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345',
          'https://feeds.soundcloud.com/playlists/soundcloud:playlists:12345/sounds.rss',
        ],
        hint: { key: 'soundcloud:playlist' },
      }

      expect(soundcloud.getFeedSpellings('playlist', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(soundcloud, [value, expected], false)
    })

    it('should return undefined for a user feed with a word in place of the id', () => {
      const value = 'http://feeds.soundcloud.com/users/soundcloud:users:alice'

      expect(soundcloud.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
