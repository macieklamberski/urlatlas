import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { namasha } from './namasha.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.namasha.com/embed/TR5Otj9Q', 'video', { id: 'TR5Otj9Q' }],
  ['https://www.namasha.com/embed/TR5Otj9Q?t=30', 'video', { id: 'TR5Otj9Q', t: '30' }],
  ['https://www.namasha.com/v/TR5Otj9Q', 'video', { id: 'TR5Otj9Q' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://namasha.com/embed/eP9x4n68', 'video', { id: 'eP9x4n68' }],
  ['https://www.namasha.com/EMBED/TR5Otj9Q/', 'video', { id: 'TR5Otj9Q' }],
  ['https://www.namasha.com/V/TR5Otj9Q', 'video', { id: 'TR5Otj9Q' }],
  ['https://www.namasha.com/v/TR5Otj9Q/', 'video', { id: 'TR5Otj9Q' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.namasha.com/embed/',
  'https://www.namasha.com/embed/TR5Otj9Q/extra',
  'https://www.namasha.com/x/embed/TR5Otj9Q',
  'https://s15.namasha.com/videos/7246593438.mp4',
  'https://evil.test/embed/TR5Otj9Q',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.namasha.com/embed/TR5Otj9Q?t=30&autoplay=true&utm_source=feed',
    'https://www.namasha.com/embed/TR5Otj9Q?t=30',
  ],
  ['https://www.namasha.com/v/TR5Otj9Q', 'https://www.namasha.com/embed/TR5Otj9Q'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://namasha.com/embed/eP9x4n68', 'https://www.namasha.com/embed/eP9x4n68'],
  ['https://www.namasha.com/EMBED/TR5Otj9Q/', 'https://www.namasha.com/embed/TR5Otj9Q'],
]

describe('namasha', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(namasha, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(namasha.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(namasha, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(namasha, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(namasha, [value, expected], true)
    })
  })
})
