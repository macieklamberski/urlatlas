import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { podetize } from './podetize.js'

const playerCases: Array<PlayerCase> = [
  ['https://player.podetize.com/?id=P8RHvvMsf&epmode=true', 'episode', { episodeId: 'P8RHvvMsf' }],
  ['https://player.podetize.com/?id=zvFEj7DPJ&epmode=true', 'episode', { episodeId: 'zvFEj7DPJ' }],
]

const refusedPlayerValues: Array<string> = [
  'https://player.podetize.com/?id=P8RHvvMsf',
  'https://player.podetize.com/?id=P8RHvvMsf&epmode=false',
  'https://player.podetize.com/?epmode=true',
  'https://player.podetize.com/loadShowcasePlayer.js',
  'https://player.podetize.com/other?id=P8RHvvMsf&epmode=true',
  'https://example.com/?id=P8RHvvMsf&epmode=true',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.podetize.com/?epmode=true&id=P8RHvvMsf',
    'https://player.podetize.com/?id=P8RHvvMsf&epmode=true',
  ],
  [
    'http://player.podetize.com/?id=P8RHvvMsf&epmode=true&utm_source=feed',
    'https://player.podetize.com/?id=P8RHvvMsf&epmode=true',
  ],
]

describe('podetize', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(podetize, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(podetize.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(podetize, [value, expected], false)
  })
})
