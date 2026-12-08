import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { soundcloud as soundcloudPlatform } from '../platforms/soundcloud.js'
import { soundcloud } from './soundcloud.js'

const embedCases: Array<EmbedCase> = [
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
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A2313626475&color=%23ff5500',
    'playlist',
    { apiOrigin: 'https://api.soundcloud.com', playlistId: '2313626475' },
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
    'https://player.soundcloud.com/player.swf?url=http%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F42888746%3Fsecret_token%3Ds-zV49D&secret_url=true',
    'track',
    {
      apiOrigin: 'http://api.soundcloud.com',
      trackId: '42888746',
      secret_token: 's-zV49D',
      scheme: 'https',
    },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy%3Fsecret_token%3Ds-vd94Qjk1b3m',
    'track',
    {
      pageOrigin: 'https://soundcloud.com',
      username: 'porzadnyagile',
      track: '063-ocena-stanu-zwinnosci-firmy',
      secret_token: 's-vd94Qjk1b3m',
    },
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
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/stingray-edmonton/bill-henderson-chilliwack%23t=1:30',
    'track',
    {
      pageOrigin: 'https://soundcloud.com',
      username: 'stingray-edmonton',
      track: 'bill-henderson-chilliwack',
      t: '1:30',
    },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/stingray-edmonton/bill-henderson-chilliwack%23t%3D1%3A30',
    'track',
    {
      pageOrigin: 'https://soundcloud.com',
      username: 'stingray-edmonton',
      track: 'bill-henderson-chilliwack',
      t: '1:30',
    },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fstingray-edmonton%2Fbill-henderson-chilliwack%3Fsi%3Dfb17def8ba41488e8b761dbbd1e33cf5%26utm_source%3Dclipboard',
    'track',
    {
      pageOrigin: 'https://soundcloud.com',
      username: 'stingray-edmonton',
      track: 'bill-henderson-chilliwack',
      si: 'fb17def8ba41488e8b761dbbd1e33cf5&utm_source=clipboard',
    },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/sets/soulhack%3Fsi%3Dabc',
    'playlist',
    { pageOrigin: 'https://soundcloud.com', username: 'forss', set: 'soulhack', si: 'abc' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss%3Fsi%3Dabc',
    'user',
    { pageOrigin: 'https://soundcloud.com', username: 'forss', si: 'abc' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/Playlists/44018',
    'playlist',
    { apiOrigin: 'https://api.soundcloud.com', playlists: 'Playlists', playlistId: '44018' },
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/Playlists/44018',
    'playlist',
    { apiOrigin: 'https://api.soundcloud.com', playlists: 'Playlists', playlistId: '44018' },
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
    'https://soundcloud.com/vision-music-promotions/sets/lettie-featuring-dave-barbarossa-crossroads-ep/s-EDW2b',
    'playlist',
    {
      host: 'soundcloud.com',
      username: 'vision-music-promotions',
      set: 'lettie-featuring-dave-barbarossa-crossroads-ep',
      secret_token: 's-EDW2b',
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
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/likes',
    'user',
    { pageOrigin: 'https://soundcloud.com', username: 'forss', tab: 'likes' },
  ],
  [
    'http://player.soundcloud.com/player.swf?url=http%3A%2F%2Fsoundcloud.com%2Fforss%2Ftracks',
    'user',
    { pageOrigin: 'http://soundcloud.com', username: 'forss', tab: 'tracks', scheme: 'http' },
  ],
  [
    'https://soundcloud.com/forss/popular-tracks',
    'user',
    { host: 'soundcloud.com', username: 'forss', tab: 'popular-tracks', scheme: 'https' },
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

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://w.soundcloud.com/player?url=https://soundcloud.com/stingray-edmonton/bill-henderson-chilliwack?si=fb17def8ba41488e8b761dbbd1e33cf5&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
    'track',
    {
      pageOrigin: 'https://soundcloud.com',
      username: 'stingray-edmonton',
      track: 'bill-henderson-chilliwack',
      si: 'fb17def8ba41488e8b761dbbd1e33cf5',
    },
  ],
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

const refusedEmbedValues: Array<string> = [
  'https://w.soundcloud.com/player/?url=https%3A//example.com/x',
  'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/abc',
  'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/1857599997color=%23ff5500auto_play=false',
  'https://w.soundcloud.com/player/?url=https%3A//feeds.soundcloud.com/stream/2386923495-linear-digressions-ai.mp3',
  'https://soundcloud.com/robots.txt',
  'https://soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy/s-vd94-jk1b3m',
  'https://evil.test/player/?url=https%3A//api.soundcloud.com/tracks/293',
  'https://w.soundcloud.com/player/',
  'https://on.soundcloud.com/?link=https%3A//example.com/x',
  'https://on.soundcloud.com/robots.txt',
  'https://on.soundcloud.com/oc32m/extra',
  'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F42888746%3Fsecret_token%3D42',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A2313626475&color=%23ff5500',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/playlists/2313626475',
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
    'https://player.soundcloud.com/player.swf?url=http%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F42888746%3Fsecret_token%3Ds-zV49D&secret_url=true',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/42888746&secret_token=s-zV49D',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Fplaylists%2F44018%3Fsecret_token%3Ds-AbC12&start_track=2',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/playlists/44018&secret_token=s-AbC12&start_track=2',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy%3Fsecret_token%3Ds-vd94Qjk1b3m',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/porzadnyagile/063-ocena-stanu-zwinnosci-firmy&secret_token=s-vd94Qjk1b3m',
  ],
  [
    'http://player.soundcloud.com/player.swf?url=http%3A%2F%2Fsoundcloud.com%2Fforss%2Fsets%2Fsoulhack%3Fsecret_token%3Ds-AbC12',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss/sets/soulhack&secret_token=s-AbC12',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/stingray-edmonton/bill-henderson-chilliwack%23t%3D1%3A30',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/stingray-edmonton/bill-henderson-chilliwack',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fforss%2Fsets%2Fsoulhack%3Fsi%3Dabc%26utm_source%3Dclipboard&start_track=2',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss/sets/soulhack&start_track=2',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/Playlists/44018',
    'https://w.soundcloud.com/player/?url=https://api.soundcloud.com/playlists/44018',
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
    'https://soundcloud.com/vision-music-promotions/sets/lettie-featuring-dave-barbarossa-crossroads-ep/s-EDW2b',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/vision-music-promotions/sets/lettie-featuring-dave-barbarossa-crossroads-ep&secret_token=s-EDW2b',
  ],
  [
    'http://player.soundcloud.com/player.swf?url=http%3A%2F%2Fsoundcloud.com%2Ferwtenpeller%2Fwar-of-the-worlds',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/erwtenpeller/war-of-the-worlds',
  ],
  [
    'https://on.soundcloud.com/oc32m?utm_source=clipboard',
    'https://w.soundcloud.com/player/?url=https://on.soundcloud.com/oc32m',
  ],
  [
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/likes&color=%23ff5500',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss',
  ],
  [
    'https://soundcloud.com/forss/reposts',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://w.soundcloud.com/player?url=https://soundcloud.com/stingray-edmonton/bill-henderson-chilliwack?si=fb17def8ba41488e8b761dbbd1e33cf5&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing',
    'https://w.soundcloud.com/player/?url=https://soundcloud.com/stingray-edmonton/bill-henderson-chilliwack',
  ],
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
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(soundcloud, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(soundcloud.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(soundcloud, [value, expected], false)
  })

  it('should build the widget from the values of a user page', () => {
    const value = soundcloudPlatform.pages.readUrl('https://soundcloud.com/forss')?.values
    const expected = 'https://w.soundcloud.com/player/?url=https://soundcloud.com/forss'

    expect(soundcloud.buildUrl('user', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(soundcloud, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(soundcloud, [value, expected], true)
    })
  })
})
