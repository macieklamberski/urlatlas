import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { spreaker } from './spreaker.js'

const embedCases: Array<EmbedCase> = [
  ['https://widget.spreaker.com/player?episode_id=52842990', 'episode', { episodeId: '52842990' }],
  [
    'https://widget.spreaker.com/player?episode_id=72762230&playlist-continuous=false',
    'episode',
    { episodeId: '72762230', 'playlist-continuous': 'false' },
  ],
  ['https://widget.spreaker.com/player?show_id=1433865', 'show', { showId: '1433865' }],
  [
    'https://www.spreaker.com/embed/player/standard?episode_id=8308864',
    'episode',
    { scheme: 'https', host: 'www.spreaker.com', variant: 'standard', episodeId: '8308864' },
  ],
  [
    'https://www.spreaker.com/episode/52842990',
    'episode',
    { scheme: 'https', host: 'www.spreaker.com', episodeId: '52842990' },
  ],
  [
    'https://www.spreaker.com/episode/scared-kid-gunsmoke-12-18-55--52842990',
    'episode',
    {
      scheme: 'https',
      host: 'www.spreaker.com',
      slug: 'scared-kid-gunsmoke-12-18-55',
      episodeId: '52842990',
    },
  ],
  [
    'https://www.spreaker.com/podcast/spreaker-live-show--1433865',
    'show',
    { scheme: 'https', host: 'www.spreaker.com', slug: 'spreaker-live-show', showId: '1433865' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.spreaker.com/show/1433865/',
    'show',
    { scheme: 'https', host: 'www.spreaker.com', showId: '1433865' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://widget.spreaker.com/player?episode_id=latest',
  'https://widget.spreaker.com/player?episode_id=abc&show_id=1433865',
  'https://widget.spreaker.com/player?theme=dark',
  'https://widget.spreaker.com/Player?episode_id=52842990',
  'https://www.spreaker.com/user/foo/players?episode_id=42',
  'https://evil.test/player?episode_id=52842990',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.spreaker.com/embed/player/standard?show_id=1060718&autoplay=false',
    'https://widget.spreaker.com/player?show_id=1060718',
  ],
  [
    'https://widget.spreaker.com/player?episode_id=72762230&theme=light&playlist=false&playlist-continuous=false&chapters-image=true',
    'https://widget.spreaker.com/player?episode_id=72762230&playlist-continuous=false',
  ],
  [
    'http://www.spreaker.com/embed/player/mini?episode_id=4901266',
    'https://widget.spreaker.com/player?episode_id=4901266',
  ],
  [
    'https://spreaker.com/podcast/spreaker-live-show--1433865',
    'https://widget.spreaker.com/player?show_id=1433865',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.spreaker.com/episode/52842990/',
    'https://widget.spreaker.com/player?episode_id=52842990',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://widget.spreaker.com/player?episode_id=72762230&playlist-continuous=false',
    'https://www.spreaker.com/episode/72762230',
  ],
  ['https://widget.spreaker.com/player?show_id=1433865', 'https://www.spreaker.com/show/1433865'],
]

describe('spreaker', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(spreaker, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(spreaker.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(spreaker, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(spreaker.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(spreaker, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(spreaker, [value, expected], true)
    })
  })
})
