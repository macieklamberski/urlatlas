import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { zencastr } from './zencastr.js'

const playerCases: Array<PlayerCase> = [
  ['https://zencastr.com/embed/cK98nMcr', 'episode', { episodeId: 'cK98nMcr' }],
  [
    'https://zen.ai/embed/6nm7PLty',
    'episode',
    { scheme: 'https', host: 'zen.ai', episodeId: '6nm7PLty' },
  ],
  [
    'https://zencastr.com/z/cK98nMcr',
    'episode',
    { scheme: 'https', host: 'zencastr.com', episodeId: 'cK98nMcr' },
  ],
  ['https://zencastr.com/embed/0C_Xr4ma', 'episode', { episodeId: '0C_Xr4ma' }],
  ['https://zencastr.com/embed/cK98nMcr9', 'episode', { episodeId: 'cK98nMcr9' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://zencastr.com/embed/cK98nMcr/', 'episode', { episodeId: 'cK98nMcr' }],
  [
    'https://www.zen.ai/embed/6nm7PLty',
    'episode',
    { scheme: 'https', host: 'zen.ai', episodeId: '6nm7PLty' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://zencastr.com/pricing',
  'https://zencastr.com/embed',
  'https://zen.ai/engineeringourfuture',
  'https://zencastr.com/embed/cK98nMcr/transcript',
  'https://evil.test/embed/cK98nMcr',
  'https://zencastr.com.evil.test/embed/cK98nMcr',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://zen.ai/embed/6nm7PLty', 'https://zencastr.com/embed/6nm7PLty'],
  ['https://zencastr.com/z/cK98nMcr', 'https://zencastr.com/embed/cK98nMcr'],
  ['http://zencastr.com/embed/cK98nMcr?t=30', 'https://zencastr.com/embed/cK98nMcr'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.zencastr.com/z/cK98nMcr/', 'https://zencastr.com/embed/cK98nMcr'],
]

describe('zencastr', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(zencastr, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(zencastr.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(zencastr, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(zencastr, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(zencastr, [value, expected], true)
    })
  })
})
