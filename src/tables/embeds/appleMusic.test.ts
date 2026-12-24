import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { appleMusic } from './appleMusic.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://embed.music.apple.com/us/album/thriller/1440857781?i=1440857785',
    'music',
    { locale: 'us', kind: 'album', name: 'thriller', itemId: '1440857781', i: '1440857785' },
  ],
  [
    'https://music.apple.com/jp/playlist/mixtape/pl.u-4JommxbIaxX578b',
    'music',
    { locale: 'jp', kind: 'playlist', name: 'mixtape', itemId: 'pl.u-4JommxbIaxX578b' },
  ],
  [
    'https://embed.music.apple.com/us/station/ochelli-com/ra.1461174708',
    'music',
    { locale: 'us', kind: 'station', name: 'ochelli-com', itemId: 'ra.1461174708' },
  ],
  ['https://music.apple.com/album/111492', 'music', { kind: 'album', itemId: '111492' }],
  [
    'https://embed.music.apple.com/us/album/thriller/1440857781?l=es-MX',
    'music',
    { locale: 'us', kind: 'album', name: 'thriller', itemId: '1440857781', l: 'es-MX' },
  ],
  [
    'https://tools.applemusic.com/embed/v1/song/1216306100?country=jp',
    'music',
    { locale: 'jp', kind: 'song', itemId: '1216306100' },
  ],
  [
    'https://tools.applemusic.com/embed/v1/album/1440857781?country=us&l=es-MX',
    'music',
    { locale: 'us', kind: 'album', itemId: '1440857781', l: 'es-MX' },
  ],
  [
    'https://tools.applemusic.com/embed/v1/album/1440857781?l=es-MX',
    'music',
    { kind: 'album', itemId: '1440857781', l: 'es-MX' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://music.apple.com/us/artist/michael-jackson/32940/see-all',
  'https://music.apple.com/us/curator/apple-music/976439548',
  'https://music.apple.com/us/browse',
  'https://tools.applemusic.com/embed/v1/curator/111492?country=us',
  'https://tools.applemusic.com/embed/v1/album/thriller/111492?country=us',
  'https://tools.applemusic.com/us/album/111492',
  'https://embed.podcasts.apple.com/us/podcast/1200361736',
]

const doubledLanguageCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.apple.com/hu/album/all-too-well-10-minute-version-taylors-version-from/1590368448?i=1590368894&l=hu%20https://music.apple.com/hu/album/all-too-well-10-minute-version-taylors-version-from/1590368448?i=1590368894&l=hu',
    'https://embed.music.apple.com/hu/album/all-too-well-10-minute-version-taylors-version-from/1590368448?i=1590368894',
  ],
  [
    'https://music.apple.com/us/album/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/us/album/1440857781',
  ],
  [
    'https://music.apple.com/album/thriller/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/album/thriller/1440857781',
  ],
  [
    'https://music.apple.com/album/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/album/1440857781',
  ],
  [
    'https://embed.music.apple.com/us/album/thriller/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/us/album/thriller/1440857781',
  ],
  [
    'https://embed.music.apple.com/us/album/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/us/album/1440857781',
  ],
  [
    'https://embed.music.apple.com/album/thriller/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/album/thriller/1440857781',
  ],
  [
    'https://embed.music.apple.com/album/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/album/1440857781',
  ],
  [
    'https://tools.applemusic.com/embed/v1/album/1440857781?country=us&l=es-MX&l=en-US',
    'https://embed.music.apple.com/us/album/1440857781',
  ],
  [
    'https://tools.applemusic.com/embed/v1/album/1440857781?l=es-MX&l=en-US',
    'https://embed.music.apple.com/album/1440857781',
  ],
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://music.apple.com/us/album/thriller/1440857781?i=1440857786&l=es-MX',
    'https://embed.music.apple.com/us/album/thriller/1440857781?i=1440857786&l=es-MX',
  ],
  [
    'https://music.apple.com/us/album/1440857781?l=es-MX',
    'https://embed.music.apple.com/us/album/1440857781?l=es-MX',
  ],
  [
    'https://music.apple.com/album/thriller/1440857781?l=es-MX',
    'https://embed.music.apple.com/album/thriller/1440857781?l=es-MX',
  ],
  [
    'https://music.apple.com/album/1440857781?l=es-MX',
    'https://embed.music.apple.com/album/1440857781?l=es-MX',
  ],
  [
    'https://music.apple.com/us/album/thriller/1440857781?i=1440857785&utm_source=feed',
    'https://embed.music.apple.com/us/album/thriller/1440857781?i=1440857785',
  ],
  [
    'https://tools.applemusic.com/embed/v1/album/1195107058?country=us',
    'https://embed.music.apple.com/us/album/1195107058',
  ],
  [
    'https://tools.applemusic.com/embed/v1/album/111492',
    'https://embed.music.apple.com/album/111492',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://tools.applemusic.com/embed/v1/album/1440857781?country=us&l=es-MX',
    'https://music.apple.com/us/album/1440857781?l=es-MX',
  ],
  [
    'https://tools.applemusic.com/embed/v1/album/1440857781?l=es-MX',
    'https://music.apple.com/album/1440857781?l=es-MX',
  ],
  [
    'https://embed.music.apple.com/us/album/thriller/1440857781?i=1440857786&l=es-MX',
    'https://music.apple.com/us/album/thriller/1440857781?i=1440857786&l=es-MX',
  ],
  [
    'https://embed.music.apple.com/us/album/1440857781?l=es-MX',
    'https://music.apple.com/us/album/1440857781?l=es-MX',
  ],
  [
    'https://embed.music.apple.com/album/thriller/1440857781?l=es-MX',
    'https://music.apple.com/album/thriller/1440857781?l=es-MX',
  ],
  [
    'https://embed.music.apple.com/album/1440857781?l=es-MX',
    'https://music.apple.com/album/1440857781?l=es-MX',
  ],
  [
    'https://embed.music.apple.com/us/album/thriller/1440857781?i=1440857785',
    'https://music.apple.com/us/album/thriller/1440857781?i=1440857785',
  ],
  [
    'https://embed.music.apple.com/us/album/1440857781',
    'https://music.apple.com/us/album/1440857781',
  ],
  [
    'https://embed.music.apple.com/album/thriller/1440857781',
    'https://music.apple.com/album/thriller/1440857781',
  ],
  ['https://embed.music.apple.com/album/1440857781', 'https://music.apple.com/album/1440857781'],
]

describe('appleMusic', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(appleMusic, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(appleMusic.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(appleMusic, [value, expected], false)
  })

  it.each(doubledLanguageCases)('should drop two languages of %s', (value, expected) => {
    expect(appleMusic.getMainUrl(value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(appleMusic.getPageUrl(value)).toBe(expected)
  })
})
