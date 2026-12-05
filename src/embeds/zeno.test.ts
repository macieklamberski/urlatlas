import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { zeno } from './zeno.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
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

const refusedPlayerValues: Array<string> = [
  'https://zeno.fm/player/',
  'https://zeno.fm/Player/halshack',
  'https://zeno.fm/player/halshack/extra',
  'https://evil.test/player/halshack',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://zeno.fm/radio/halshack/', 'https://zeno.fm/player/halshack'],
  ['http://zeno.fm/player/StraightTalkRadio', 'https://zeno.fm/player/StraightTalkRadio'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.zeno.fm/player/radio-panamericana-bolivia',
    'https://zeno.fm/player/radio-panamericana-bolivia',
  ],
]

describe('zeno', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(zeno, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(zeno.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(zeno, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(zeno, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(zeno, [value, expected], true)
    })
  })
})
