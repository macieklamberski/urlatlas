import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { yandexMusic } from './yandexMusic.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://music.yandex.ru/iframe/album/6965469/track/152405368',
    'track',
    { album: '6965469', track: '152405368' },
  ],
  [
    'https://music.yandex.ru/iframe/track/69287796/11578229',
    'track',
    { scheme: 'https', host: 'music.yandex.ru', track: '69287796', album: '11578229' },
  ],
  [
    'https://music.yandex.ru/iframe/#album/63123/track/27037167',
    'track',
    { scheme: 'https', host: 'music.yandex.ru', album: '63123', track: '27037167' },
  ],
  [
    'https://music.yandex.ru/iframe/#track/27037167/63123/',
    'track',
    { scheme: 'https', host: 'music.yandex.ru', track: '27037167', album: '63123' },
  ],
  [
    'https://music.yandex.by/iframe/#track/5978393/656696/hide/cover/black/',
    'track',
    {
      scheme: 'https',
      host: 'music.yandex.by',
      track: '5978393',
      album: '656696',
      layout: 'hide/cover/black/',
    },
  ],
  [
    'https://music.yandex.ru/iframe/#track/2223513:221094',
    'track',
    { scheme: 'https', host: 'music.yandex.ru', track: '2223513', album: '221094' },
  ],
  [
    'https://music.yandex.ru/album/6965469/track/152405368',
    'track',
    { scheme: 'https', host: 'music.yandex.ru', album: '6965469', track: '152405368' },
  ],
  ['https://music.yandex.ru/iframe/track/18992685', 'track', { track: '18992685' }],
  [
    'http://music.yandex.ru/embed/18992685/track.swf',
    'track',
    { scheme: 'http', host: 'music.yandex.ru', track: '18992685' },
  ],
  [
    'http://music.yandex.ua/embed/6098590/track.swf',
    'track',
    { scheme: 'http', host: 'music.yandex.ua', track: '6098590' },
  ],
  ['https://music.yandex.ru/iframe/album/42895752', 'album', { album: '42895752' }],
  [
    'https://music.yandex.com/iframe/album/39233612',
    'album',
    { scheme: 'https', host: 'music.yandex.com', album: '39233612' },
  ],
  [
    'https://music.yandex.ru/iframe/#album/13437127',
    'album',
    { scheme: 'https', host: 'music.yandex.ru', album: '13437127' },
  ],
  [
    'https://music.yandex.ru/iframe/#album/222130/white/F4F4F4/',
    'album',
    { scheme: 'https', host: 'music.yandex.ru', album: '222130', layout: 'white/F4F4F4/' },
  ],
  [
    'https://music.yandex.ru/album/42895752',
    'album',
    { scheme: 'https', host: 'music.yandex.ru', album: '42895752' },
  ],
  [
    'https://music.yandex.ru/iframe/playlist/yandexmusic/1624',
    'playlist',
    { owner: 'yandexmusic', playlist: '1624' },
  ],
  [
    'https://music.yandex.by/iframe/#playlist/dr.Yudik/1000',
    'playlist',
    { scheme: 'https', host: 'music.yandex.by', owner: 'dr.Yudik', playlist: '1000' },
  ],
  [
    'https://music.yandex.ru/iframe/#playlist/uid-33vqrjsl/1000/show/cover/description/',
    'playlist',
    {
      scheme: 'https',
      host: 'music.yandex.ru',
      owner: 'uid-33vqrjsl',
      playlist: '1000',
      layout: 'show/cover/description/',
    },
  ],
  [
    'https://music.yandex.kg/album/6965469/track/152405368',
    'track',
    { scheme: 'https', host: 'music.yandex.kg', album: '6965469', track: '152405368' },
  ],
  [
    'https://music.yandex.uz/album/6965469',
    'album',
    { scheme: 'https', host: 'music.yandex.uz', album: '6965469' },
  ],
  // Constructed: no real host has a two-label ending, so this pins the any-ending read.
  [
    'https://music.yandex.com.tr/album/6965469',
    'album',
    { scheme: 'https', host: 'music.yandex.com.tr', album: '6965469' },
  ],
  [
    'https://music.yandex.ru/users/gigabyte-artur/playlists/1016',
    'playlist',
    { scheme: 'https', host: 'music.yandex.ru', owner: 'gigabyte-artur', playlist: '1016' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://music.yandex.ru/iframe/album/42895752/', 'album', { album: '42895752' }],
  ['https://music.yandex.ru/IFRAME/ALBUM/42895752', 'album', { album: '42895752' }],
]

const refusedEmbedValues: Array<string> = [
  'https://evil.test/iframe/album/42895752',
  'https://music.yandex.ru/x/album/42895752',
  'https://music.yandex.ru/iframe/station/42895752',
  'https://music.yandex.ru/iframe/',
  'https://music.yandex.ru/iframe/#album/',
  'https://music.yandex.ru/iframe/#track/',
  'https://music.yandex.ru/iframe/#track/:221094',
  'https://music.yandex.ru/iframe/playlist/yandexmusic',
  'https://music.yandex.ru/artist/292912',
  'https://music.yandex.ru/album/6965469/foo',
  'https://music.yandex.yandex.ru/album/6965469',
  'https://music.notyandex.ru/album/6965469',
  'https://yandex.ru/album/6965469',
  'http://music.yandex.ru/embed/18992685/album.swf',
  'http://music.yandex.ru/embed/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.yandex.ru/iframe/album/42895752?theme=black&utm_source=feed',
    'https://music.yandex.ru/iframe/album/42895752',
  ],
  [
    'https://music.yandex.ru/iframe/album/42895752#track/27037167/63123',
    'https://music.yandex.ru/iframe/album/42895752',
  ],
  [
    'https://music.yandex.ru/iframe/track/69287796/11578229',
    'https://music.yandex.ru/iframe/album/11578229/track/69287796',
  ],
  [
    'https://music.yandex.ru/iframe/#track/27037167/63123/',
    'https://music.yandex.ru/iframe/album/63123/track/27037167',
  ],
  [
    'https://music.yandex.by/iframe/#track/5978393/656696/hide/cover/black/',
    'https://music.yandex.ru/iframe/album/656696/track/5978393',
  ],
  [
    'https://music.yandex.ru/iframe/#track/2223513:221094',
    'https://music.yandex.ru/iframe/album/221094/track/2223513',
  ],
  [
    'https://music.yandex.ru/iframe/#album/222130/track/',
    'https://music.yandex.ru/iframe/album/222130',
  ],
  [
    'https://music.yandex.ru/iframe/#album/222130/white/F4F4F4/',
    'https://music.yandex.ru/iframe/album/222130',
  ],
  [
    'https://music.yandex.ru/iframe/#playlist/uid-33vqrjsl/1000/show/cover/description/',
    'https://music.yandex.ru/iframe/playlist/uid-33vqrjsl/1000',
  ],
  [
    'http://music.yandex.ua/embed/6098590/track.swf',
    'https://music.yandex.ru/iframe/track/6098590',
  ],
  [
    'https://music.yandex.com/iframe/album/39233612',
    'https://music.yandex.ru/iframe/album/39233612',
  ],
  [
    'https://music.yandex.ru/iframe/#album/222130?x',
    'https://music.yandex.ru/iframe/album/222130%3Fx',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.yandex.ru/IFRAME/ALBUM/42895752',
    'https://music.yandex.ru/iframe/album/42895752',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.yandex.ru/iframe/album/3829018/track/31402453',
    'https://music.yandex.ru/album/3829018/track/31402453',
  ],
  ['https://music.yandex.ru/iframe/track/31402453', 'https://music.yandex.ru/track/31402453'],
  ['https://music.yandex.ru/iframe/album/3829018', 'https://music.yandex.ru/album/3829018'],
  [
    'https://music.yandex.ru/iframe/playlist/music-blog/2302',
    'https://music.yandex.ru/users/music-blog/playlists/2302',
  ],
]

const profileCases: Array<[string, Record<string, string>]> = [
  ['https://music.yandex.ru/artist/292912', { host: 'music.yandex.ru', artist: '292912' }],
  ['https://music.yandex.ru/artist/292912/', { host: 'music.yandex.ru', artist: '292912' }],
  ['https://music.yandex.kg/artist/292912', { host: 'music.yandex.kg', artist: '292912' }],
  ['https://music.yandex.ru/artist/292912/tracks', { host: 'music.yandex.ru', artist: '292912' }],
  // Constructed: no real host has a two-label ending, so this pins the any-ending read.
  ['https://music.yandex.com.tr/artist/292912', { host: 'music.yandex.com.tr', artist: '292912' }],
]

const refusedProfileValues: Array<string> = [
  'https://music.yandex.yandex.ru/artist/292912',
  'https://evil.test/artist/292912',
  'https://music.yandex.ru/artist/',
]

describe('yandexMusic', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(yandexMusic, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(yandexMusic.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(yandexMusic, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(yandexMusic.getPageUrl(value)).toBe(expected)
  })

  it.each(profileCases)('should read %s as the author profile', (value, expected) => {
    const profile = yandexMusic.readProfileUrl(value)

    expect(profile?.values).toEqual(expected)
  })

  it.each(refusedProfileValues)('should read no profile for %s', (value) => {
    expect(yandexMusic.readProfileUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(yandexMusic, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(yandexMusic, [value, expected], true)
    })
  })
})
