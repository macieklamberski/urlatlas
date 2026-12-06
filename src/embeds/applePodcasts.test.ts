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
  'https://embed.podcasts.apple.com/us/toString/the-daily/id1200361736',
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
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://podcasts.apple.com/podcast/id1693303954?i=1000664459889',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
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
