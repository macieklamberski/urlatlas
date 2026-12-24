import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { zeno } from './zeno.js'

const embedCases: Array<EmbedCase> = [
  ['https://zeno.fm/player/halshack', 'station', { station: 'halshack' }],
  [
    'https://zeno.fm/player/radio-panamericana-bolivia',
    'station',
    { station: 'radio-panamericana-bolivia' },
  ],
  ['https://zeno.fm/player/StraightTalkRadio', 'station', { station: 'StraightTalkRadio' }],
  [
    'https://zeno.fm/radio/halshack/',
    'station',
    { scheme: 'https', host: 'zeno.fm', station: 'halshack' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.zeno.fm/player/radio-panamericana-bolivia',
    'station',
    { station: 'radio-panamericana-bolivia' },
  ],
  ['https://zeno.fm/player/halshack/', 'station', { station: 'halshack' }],
  [
    'https://zeno.fm/radio/halshack',
    'station',
    { scheme: 'https', host: 'zeno.fm', station: 'halshack' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://zeno.fm/player/',
  'https://zeno.fm/Player/halshack',
  'https://zeno.fm/player/halshack/extra',
  'https://evil.test/player/halshack',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zeno.fm/radio/halshack/', 'https://zeno.fm/player/halshack'],
  ['http://zeno.fm/player/StraightTalkRadio', 'https://zeno.fm/player/StraightTalkRadio'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.zeno.fm/player/radio-panamericana-bolivia',
    'https://zeno.fm/player/radio-panamericana-bolivia',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://zeno.fm/player/halshack', 'https://zeno.fm/radio/halshack/'],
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

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(zeno, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(zeno, [value, expected], true)
    })
  })
})
