import { describe, expect, it } from 'bun:test'
import { applePodcasts as applePodcastsPlatform } from '../../platforms/applePodcasts.js'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { applePodcasts } from './applePodcasts.js'

const embedCases: Array<EmbedCase> = [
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
    'https://podcasts.apple.com/us/podcast/id1200361736',
    'podcast',
    { locale: 'us', id: '1200361736' },
  ],
  [
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
    'episode',
    { locale: 'us', episodeId: '1000664459889' },
  ],
  [
    'https://podcasts.apple.com/us/episode/1000664459889',
    'episode',
    { locale: 'us', episodeId: '1000664459889' },
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/undertone/id1693303954?i=1000664459889',
    'episode',
    { locale: 'us', name: 'undertone', id: '1693303954', episodeId: '1000664459889' },
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
    'podcast',
    { locale: 'us', id: '1200361736', l: 'es-MX' },
  ],
  [
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
    'episode',
    { locale: 'us', episodeId: '1000664459889', l: 'es-MX' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
  'https://embed.podcasts.apple.com/us/toString/the-daily/id1200361736',
  'https://example.com/us/album/thriller/1440857781',
]

const doubledLanguageCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.podcasts.apple.com/us/podcast/undertone/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/the-daily/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://podcasts.apple.com/us/podcast/undertone/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://podcasts.apple.com/us/podcast/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://podcasts.apple.com/us/podcast/the-daily/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://podcasts.apple.com/us/podcast/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/undertone/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/the-daily/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://podcasts.apple.com/podcast/undertone/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://podcasts.apple.com/podcast/id1693303954?i=1000664459889&l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://podcasts.apple.com/podcast/the-daily/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://podcasts.apple.com/podcast/id1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://podcasts.apple.com/us/podcast/1200361736?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
  [
    'https://podcasts.apple.com/us/episode/1000664459889?l=es-MX&l=en-US',
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
  ],
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://embed.podcasts.apple.com/mx/podcast/undertone/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/mx/episode/1000664459889?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/us/podcast/undertone/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/us/podcast/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/undertone/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/podcast/undertone/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/podcast/id1693303954?i=1000664459889&l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/the-daily/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/us/podcast/the-daily/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/us/podcast/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/the-daily/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/podcast/the-daily/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/podcast/id1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/us/podcast/1200361736?l=es-MX',
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
  ],
  [
    'https://podcasts.apple.com/us/episode/1000664459889?l=es-MX',
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.podcasts.apple.com/us/podcast/the-daily/ID1200361736',
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.podcasts.apple.com/us/podcast/1200361736?l=es-MX',
    'https://podcasts.apple.com/us/podcast/id1200361736?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/the-daily/id1200361736?l=es-MX',
    'https://podcasts.apple.com/podcast/id1200361736?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/us/episode/1000664459889?l=es-MX',
    'https://podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/undertone/id1693303954?i=1000664459889&l=es-MX',
    'https://podcasts.apple.com/us/episode/1000664459889?l=es-MX',
  ],
  [
    'https://embed.podcasts.apple.com/us/podcast/1200361736',
    'https://podcasts.apple.com/us/podcast/id1200361736',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/the-daily/id1200361736',
    'https://podcasts.apple.com/podcast/id1200361736',
  ],
  [
    'https://embed.podcasts.apple.com/us/episode/1000664459889',
    'https://podcasts.apple.com/us/episode/1000664459889',
  ],
  [
    'https://embed.podcasts.apple.com/podcast/undertone/id1693303954?i=1000664459889',
    'https://podcasts.apple.com/us/episode/1000664459889',
  ],
]

describe('applePodcasts', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(applePodcasts, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(applePodcasts.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(applePodcasts, [value, expected], false)
  })

  it.each(doubledLanguageCases)('should drop two languages of %s', (value, expected) => {
    expect(applePodcasts.getMainUrl(value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(applePodcasts.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed from the values of a podcast page', () => {
    const value = applePodcastsPlatform.pages.readUrl(
      'https://podcasts.apple.com/us/podcast/the-daily/id1200361736',
    )?.values
    const expected = 'https://embed.podcasts.apple.com/us/podcast/1200361736'

    expect(applePodcasts.buildUrl('podcast', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(applePodcasts, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(applePodcasts, [value, expected], true)
    })
  })
})
