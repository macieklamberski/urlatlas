import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { zeno } from './zeno.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://listen.zeno.fm/player/halshack?player-id=&station-id=halshack',
    'station',
    { station: 'halshack' },
  ],
  ['https://zeno.fm/player/halshack', 'station', { station: 'halshack' }],
  [
    'https://zeno.fm/player/radio-panamericana-bolivia',
    'station',
    { station: 'radio-panamericana-bolivia' },
  ],
  ['https://zeno.fm/player/StraightTalkRadio', 'station', { station: 'StraightTalkRadio' }],
  ['https://zeno.fm/radio/halshack/', 'station', { station: 'halshack' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.zeno.fm/player/radio-panamericana-bolivia',
    'station',
    { station: 'radio-panamericana-bolivia' },
  ],
  ['https://zeno.fm/player/halshack/', 'station', { station: 'halshack' }],
  ['https://zeno.fm/radio/halshack', 'station', { station: 'halshack' }],
]

const refusedEmbedValues: Array<string> = [
  'https://zeno.fm/player/',
  'https://zeno.fm/Player/halshack',
  'https://zeno.fm/player/halshack/extra',
  'https://evil.test/player/halshack',
  'https://listen.zeno.fm/player/halshack',
  'https://listen.zeno.fm/player/halshack?station-id=halshack',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://zeno.fm/radio/halshack/',
    'https://listen.zeno.fm/player/halshack?player-id&station-id=halshack',
  ],
  [
    'http://zeno.fm/player/StraightTalkRadio',
    'https://listen.zeno.fm/player/StraightTalkRadio?player-id&station-id=StraightTalkRadio',
  ],
  [
    'https://listen.zeno.fm/player/halshack?player-id=&station-id=halshack&autoplay=true',
    'https://listen.zeno.fm/player/halshack?player-id&station-id=halshack',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.zeno.fm/player/radio-panamericana-bolivia',
    'https://listen.zeno.fm/player/radio-panamericana-bolivia?player-id&station-id=radio-panamericana-bolivia',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zeno.fm/player/halshack', 'https://zeno.fm/radio/halshack/'],
  [
    'https://listen.zeno.fm/player/halshack?player-id&station-id=halshack',
    'https://zeno.fm/radio/halshack/',
  ],
]

describe('zeno', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(zeno, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(zeno.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(zeno, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(zeno.getPageUrl(value)).toBe(expected)
  })

  it('should build the player of a station', () => {
    const value = { station: 'halshack' }
    const expected = 'https://listen.zeno.fm/player/halshack?player-id&station-id=halshack'

    expect(zeno.buildUrl('station', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(zeno, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(zeno, [value, expected], true)
    })
  })
})
