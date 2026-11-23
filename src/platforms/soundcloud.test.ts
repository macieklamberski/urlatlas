import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
    'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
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

const pageCases: Array<PageCase> = [
  [
    'https://soundcloud.com/alice',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://www.soundcloud.com/alice',
    'user',
    { host: 'www.soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://m.soundcloud.com/alice',
    'user',
    { host: 'm.soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/tracks',
    'user',
    { host: 'soundcloud.com', username: 'alice', tail: ['tracks'], scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/likes',
    'user',
    { host: 'soundcloud.com', username: 'alice', tail: ['likes'], scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/first-song',
    'user',
    { host: 'soundcloud.com', username: 'alice', tail: ['first-song'], scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/sets/summer',
    'user',
    { host: 'soundcloud.com', username: 'alice', tail: ['sets', 'summer'], scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/sets/example',
    'user',
    { host: 'soundcloud.com', username: 'alice', tail: ['sets', 'example'], scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://soundcloud.com',
  'https://soundcloud.com/robots.txt',
  'https://soundcloud.com/%40alice',
  'https://example.com/alice',
  'not-a-url',
]

describe('soundcloud', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(soundcloud.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a user feed with a word in place of the id', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:alice/sounds.rss'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed with a word before the id', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:alice:12345/sounds.rss'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a playlist feed with a word in place of the id', () => {
      const value = 'https://feeds.soundcloud.com/playlists/soundcloud:sets:alice/sounds.rss'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path under another file name', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:12345/tracks.rss'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://soundcloud.com/alice'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://soundcloud.com/users/soundcloud:users:12345/sounds.rss'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/users/soundcloud:users:12345/sounds.rss'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the tracks feed of a user id', () => {
      const value = { userId: '12345' }
      const expected = 'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss'

      expect(soundcloud.feeds.getFeedUrl('tracks', value)).toBe(expected)
    })

    it('should return undefined for the tracks feed of a word in place of the id', () => {
      const value = { userId: 'alice' }

      expect(soundcloud.feeds.getFeedUrl('tracks', value)).toBeUndefined()
    })

    it('should return undefined for the tracks feed without a user id', () => {
      const value = {}

      expect(soundcloud.feeds.getFeedUrl('tracks', value)).toBeUndefined()
    })

    it('should build the feed of a playlist id', () => {
      const value = { playlistId: '12345' }
      const expected = 'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss'

      expect(soundcloud.feeds.getFeedUrl('playlist', value)).toBe(expected)
    })

    it('should return undefined for the playlist feed of a word in place of the id', () => {
      const value = { playlistId: 'summer' }

      expect(soundcloud.feeds.getFeedUrl('playlist', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the tracks feed with and without sounds.rss', () => {
      const value = { userId: '12345' }
      const expected: FeedEntry = {
        uri: [
          'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss',
          'https://feeds.soundcloud.com/users/soundcloud:users:12345',
        ],
        hint: { key: 'soundcloud:tracks' },
      }

      expect(soundcloud.feeds.getFeedSpellings('tracks', value)).toEqual(expected)
    })

    it('should return the playlist feed under sets and under playlists', () => {
      const value = { playlistId: '12345' }
      const expected: FeedEntry = {
        uri: [
          'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss',
          'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345',
          'https://feeds.soundcloud.com/playlists/soundcloud:playlists:12345/sounds.rss',
        ],
        hint: { key: 'soundcloud:playlist' },
      }

      expect(soundcloud.feeds.getFeedSpellings('playlist', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [soundcloud])).toBe(expected)
    })

    it('should return undefined for a tracks feed already on its main URL', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss'

      expect(getMainFeedUrl(value, [soundcloud])).toBeUndefined()
    })

    it('should return undefined for a playlist feed already on its main URL', () => {
      const value = 'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss'

      expect(getMainFeedUrl(value, [soundcloud])).toBeUndefined()
    })

    it('should return undefined for a user feed with a word in place of the id', () => {
      const value = 'http://feeds.soundcloud.com/users/soundcloud:users:alice'

      expect(getMainFeedUrl(value, [soundcloud])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = soundcloud.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(soundcloud.pages.read(value)).toBeUndefined()
    })
  })
})
