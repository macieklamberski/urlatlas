import { describe, expect, it } from 'bun:test'
import { applePodcasts as applePodcastsPlatform } from '../platforms/applePodcasts.js'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { applePodcasts } from './applePodcasts.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
    'podcast',
    { locale: 'us', id: '1200361736' },
  ],
  [
    'https://podcasts.apple.com/us/podcast/the-daily/id1200361736',
    'podcast',
    { locale: 'us', name: 'the-daily', id: '1200361736' },
  ],
  [
    'https://embed.podcasts.apple.com/gb/podcast/exploaded/id1887512662',
    'podcast',
    { locale: 'gb', name: 'exploaded', id: '1887512662' },
  ],
  ['https://podcasts.apple.com/podcast/id1200361736', 'podcast', { id: '1200361736' }],
  [
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
    'episode',
    { locale: 'us', episodeId: '1000664459889' },
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/undertone/id1693303954?i=1000664459889',
    'episode',
    { locale: 'us', name: 'undertone', id: '1693303954', episodeId: '1000664459889' },
  ],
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
    'https://tools.applemusic.com/embed/v1/song/1216306100?country=jp',
    'music',
    { locale: 'jp', kind: 'song', itemId: '1216306100' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://embed.podcasts.apple.com/us/Podcast/the-daily/id1200361736',
    'podcast',
    { locale: 'us', name: 'the-daily', id: '1200361736' },
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/1200361736/',
    'podcast',
    { locale: 'us', id: '1200361736' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://music.apple.com/us/artist/michael-jackson/32940/see-all',
  'https://music.apple.com/us/curator/apple-music/976439548',
  'https://music.apple.com/us/browse',
  'https://embed.podcasts.apple.com/us/toString/the-daily/id1200361736',
  'https://tools.applemusic.com/embed/v1/curator/111492?country=us',
  'https://tools.applemusic.com/embed/v1/album/thriller/111492?country=us',
  'https://tools.applemusic.com/us/album/111492',
  'https://example.com/us/album/thriller/1440857781',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://podcasts.apple.com/us/podcast/the-daily/id1200361736?uo=4',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://podcasts.apple.com/us/podcast/undertone/id1693303954?i=1000664459889',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://podcasts.apple.com/podcast/the-daily/id1200361736',
    'https://embed.podcasts.apple.com/podcast/1200361736',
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.podcasts.apple.com/us/podcast/the-daily/ID1200361736',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
]

describe('applePodcasts', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(applePodcasts, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(applePodcasts.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(applePodcasts, [value, expected], false)
  })

  it('should build the player from the values of a podcast page', () => {
    const value = applePodcastsPlatform.pages.readUrl(
      'https://podcasts.apple.com/us/podcast/the-daily/id1200361736',
    )?.values
    const expected = 'https://embed.podcasts.apple.com/us/podcast/1200361736'

    expect(applePodcasts.buildUrl('podcast', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(applePodcasts, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(applePodcasts, [value, expected], true)
    })
  })
})
