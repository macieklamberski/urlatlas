import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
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
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/likes',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/first-song',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/sets/summer',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/alice/sets/example',
    'user',
    { host: 'soundcloud.com', username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://soundcloud.com',
  'https://soundcloud.com/robots.txt',
  'https://soundcloud.com/%40alice',
  'https://example.com/alice',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/293',
    'track',
    { trackId: '293' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/293',
    'track',
    { trackId: '293' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi-v2.soundcloud.com%2Ftracks%2F293',
    'track',
    { apiOrigin: 'https://api-v2.soundcloud.com', trackId: '293' },
  ],
  [
    'https://w.soundcloud.com/player/?url=http%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F293',
    'track',
    { apiOrigin: 'http://api.soundcloud.com', trackId: '293' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2Fsoundcloud%253Atracks%253A293',
    'track',
    { apiOrigin: 'https://api.soundcloud.com', trackId: '293' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2Fsoundcloud%3Atracks%3A293',
    'track',
    { apiOrigin: 'https://api.soundcloud.com', trackId: '293' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/1973903363&secret_token=s-fBVlZAx2dIY',
    'track',
    { trackId: '1973903363', secret_token: 's-fBVlZAx2dIY' },
  ],
  [
    'https://player.soundcloud.com/player.swf?url=http%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F68669052',
    'track',
    { apiOrigin: 'http://api.soundcloud.com', trackId: '68669052', scheme: 'https' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/44018&start_track=2',
    'playlist',
    { playlistId: '44018', start_track: '2' },
  ],
  [
    'https://player.soundcloud.com/player.swf?url=http%3A%2F%2Fapi.soundcloud.com%2Fplaylists%2F44018',
    'playlist',
    { apiOrigin: 'http://api.soundcloud.com', playlistId: '44018', scheme: 'https' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/users/183',
    'user',
    { userId: '183' },
  ],
  [
    'https://player.soundcloud.com/player.swf?url=http%3A%2F%2Fapi.soundcloud.com%2Fusers%2F183',
    'user',
    { apiOrigin: 'http://api.soundcloud.com', userId: '183', scheme: 'https' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/sets/soulhack',
    'playlist',
    { username: 'forss', set: 'soulhack' },
  ],
  [
    'https://soundcloud.com/forss/sets/soulhack',
    'playlist',
    { host: 'soundcloud.com', username: 'forss', set: 'soulhack', scheme: 'https' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/flickermood',
    'track',
    { username: 'forss', track: 'flickermood' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//www.soundcloud.com/forss/flickermood',
    'track',
    { pageOrigin: 'https://www.soundcloud.com', username: 'forss', track: 'flickermood' },
  ],
  [
    'https://w.soundcloud.com/player/?url=http%3A//m.soundcloud.com/forss/flickermood',
    'track',
    { pageOrigin: 'http://m.soundcloud.com', username: 'forss', track: 'flickermood' },
  ],
  [
    'http://player.soundcloud.com/player.swf?url=http%3A%2F%2Fsoundcloud.com%2Ferwtenpeller%2Fwar-of-the-worlds',
    'track',
    {
      pageOrigin: 'http://soundcloud.com',
      username: 'erwtenpeller',
      track: 'war-of-the-worlds',
      scheme: 'http',
    },
  ],
  [
    'https://soundcloud.com/forss/flickermood',
    'track',
    { host: 'soundcloud.com', username: 'forss', track: 'flickermood', scheme: 'https' },
  ],
  [
    'https://www.soundcloud.com/forss/flickermood',
    'track',
    { host: 'www.soundcloud.com', username: 'forss', track: 'flickermood', scheme: 'https' },
  ],
  [
    'https://m.soundcloud.com/forss/flickermood',
    'track',
    { host: 'm.soundcloud.com', username: 'forss', track: 'flickermood', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy/s-vd94Qjk1b3m',
    'track',
    {
      host: 'soundcloud.com',
      username: 'porzadnyagile',
      track: '063-ocena-stanu-zwinnosci-firmy',
      secret_token: 's-vd94Qjk1b3m',
      scheme: 'https',
    },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss',
    'user',
    { username: 'forss' },
  ],
  [
    'https://soundcloud.com/forss',
    'user',
    { host: 'soundcloud.com', username: 'forss', scheme: 'https' },
  ],
  [
    'https://on.soundcloud.com/0najajuRGrJ1TMJv89',
    'share',
    { code: '0najajuRGrJ1TMJv89', scheme: 'https' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//on.soundcloud.com/oc32m',
    'share',
    { code: 'oc32m' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://w.soundcloud.com/player?url=https%3A//api.soundcloud.com/tracks/293',
    'track',
    { trackId: '293' },
  ],
  [
    'https://soundcloud.com/forss/flickermood/',
    'track',
    { host: 'soundcloud.com', username: 'forss', track: 'flickermood', scheme: 'https' },
  ],
  [
    'https://soundcloud.com/forss/',
    'user',
    { host: 'soundcloud.com', username: 'forss', scheme: 'https' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://w.soundcloud.com/player/?url=https%3A//example.com/x',
  'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/abc',
  'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/Playlists/44018',
  'https://w.soundcloud.com/player/?url=https%3A//feeds.soundcloud.com/stream/2386923495-linear-digressions-ai.mp3',
  'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/flickermood%3Fsi%3Dabc',
  'https://soundcloud.com/robots.txt',
  'https://soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy/s-vd94-jk1b3m',
  'https://evil.test/player/?url=https%3A//api.soundcloud.com/tracks/293',
  'https://w.soundcloud.com/player/',
  'https://on.soundcloud.com/?link=https%3A//example.com/x',
  'https://on.soundcloud.com/robots.txt',
  'https://on.soundcloud.com/oc32m/extra',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/960916747&color=%23ff5500&auto_play=true&show_teaser=false',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/960916747',
  ],
  [
    'https://w.soundcloud.com/player/?visual=true&url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F1973903363&show_artwork=true&secret_token=s-fBVlZAx2dIY',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/1973903363&secret_token=s-fBVlZAx2dIY',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi-v2.soundcloud.com%2Ftracks%2F293',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/293',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2Fsoundcloud%253Atracks%253A293',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/293',
  ],
  [
    'https://w.soundcloud.com/player/?start_track=0&url=https%3A%2F%2Fapi.soundcloud.com%2Fplaylists%2F44018',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/playlists/44018&start_track=0',
  ],
  [
    'http://player.soundcloud.com/player.swf?url=http%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F68669052&show_comments=true',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/68669052',
  ],
  [
    'https://www.soundcloud.com/forss/flickermood',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss/flickermood',
  ],
  [
    'https://soundcloud.com/forss/sets/soulhack',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss/sets/soulhack',
  ],
  [
    'https://soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy/s-vd94Qjk1b3m',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy&secret_token=s-vd94Qjk1b3m',
  ],
  [
    'http://player.soundcloud.com/player.swf?url=http%3A%2F%2Fsoundcloud.com%2Ferwtenpeller%2Fwar-of-the-worlds',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/erwtenpeller/war-of-the-worlds',
  ],
  [
    'https://on.soundcloud.com/oc32m?utm_source=clipboard',
    'https://w.soundcloud.com/player/?url=https://on.soundcloud.com/oc32m',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://soundcloud.com/forss/flickermood/',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss/flickermood',
  ],
  [
    'https://w.soundcloud.com/player?url=https%3A//api.soundcloud.com/tracks/293',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/293',
  ],
]

describe('soundcloud', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(soundcloud, [value, expected], false)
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

      expect(soundcloud.feeds.getFeedUrl('tracks', { values: value })).toBe(expected)
    })

    it('should return undefined for the tracks feed of a word in place of the id', () => {
      const value = { userId: 'alice' }

      expect(soundcloud.feeds.getFeedUrl('tracks', { values: value })).toBeUndefined()
    })

    it('should return undefined for the tracks feed without a user id', () => {
      const value = {}

      expect(soundcloud.feeds.getFeedUrl('tracks', { values: value })).toBeUndefined()
    })

    it('should build the feed of a playlist id', () => {
      const value = { playlistId: '12345' }
      const expected = 'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss'

      expect(soundcloud.feeds.getFeedUrl('playlist', { values: value })).toBe(expected)
    })

    it('should return undefined for the playlist feed of a word in place of the id', () => {
      const value = { playlistId: 'summer' }

      expect(soundcloud.feeds.getFeedUrl('playlist', { values: value })).toBeUndefined()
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

      expect(soundcloud.feeds.getFeedSpellings('tracks', { values: value })).toEqual(expected)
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

      expect(soundcloud.feeds.getFeedSpellings('playlist', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(soundcloud, [value, expected], false)
    })

    it('should keep a tracks feed already on its main URL', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:12345/sounds.rss'

      expect(getMainFeedUrl(value, [soundcloud])).toBe(value)
    })

    it('should keep a playlist feed already on its main URL', () => {
      const value = 'https://feeds.soundcloud.com/playlists/soundcloud:sets:12345/sounds.rss'

      expect(getMainFeedUrl(value, [soundcloud])).toBe(value)
    })

    it('should return undefined for a user feed with a word in place of the id', () => {
      const value = 'http://feeds.soundcloud.com/users/soundcloud:users:alice'

      expect(getMainFeedUrl(value, [soundcloud])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(soundcloud.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(soundcloud.pages.readUrl(value)).toBeUndefined()
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(soundcloud.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(soundcloud.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(soundcloud.embeds, [value, expected], false)
    })

    it('should build the widget from the values of a user page', () => {
      const value = soundcloud.pages.readUrl('https://soundcloud.com/forss')?.values
      const expected = 'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss'

      expect(soundcloud.embeds.buildUrl('user', value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(soundcloud.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(soundcloud.embeds, [value, expected], true)
      })
    })
  })

  describe('favicons', () => {
    it('should read an avatar', () => {
      const value = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-t500x500.jpg'
      const expected = 'icon'
      const key = soundcloud.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should not read the artwork of a track', () => {
      const value = 'https://i1.sndcdn.com/artworks-000098765432-ghijkl-t500x500.jpg'

      expect(soundcloud.favicons.readUrl(value)).toBeUndefined()
    })

    it('should write a large avatar at 500 pixels', () => {
      const value = 'https://i1.sndcdn.com/avatars-1jBSOhYXPHd4flnl-arz4BA-large.jpg'
      const expected = 'https://i1.sndcdn.com/avatars-1jBSOhYXPHd4flnl-arz4BA-t500x500.jpg'

      expect(soundcloud.favicons.getMainFaviconUrl(value)).toBe(expected)
    })

    it('should keep a 500 pixel avatar as written', () => {
      const value = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-t500x500.jpg'

      expect(soundcloud.favicons.getMainFaviconUrl(value)).toBe(value)
    })

    it('should keep an original avatar as written', () => {
      const value = 'https://i1.sndcdn.com/avatars-000012345678-abcdef-original.png'

      const key = soundcloud.favicons.readUrl(value)?.key

      expect(soundcloud.favicons.getMainFaviconUrl(value)).toBe(value)
      expect(key).toBe('icon')
    })
  })
})
