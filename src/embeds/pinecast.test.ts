import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { pinecast } from './pinecast.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'episode',
    { episodeId: 'fd8fd547-b572-4ff7-ae71-b8c944b7a471' },
  ],
  [
    'https://pinecast.com/player/3bd03284-caa4-49c3-9f6c-c2e65a269b73?theme=thick',
    'episode',
    { episodeId: '3bd03284-caa4-49c3-9f6c-c2e65a269b73' },
  ],
  [
    'http://pinecast.com/player/463fa99c-b84c-464e-95fe-d679dd91c938',
    'episode',
    { episodeId: '463fa99c-b84c-464e-95fe-d679dd91c938' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471/',
    'episode',
    { episodeId: 'fd8fd547-b572-4ff7-ae71-b8c944b7a471' },
  ],
  [
    'https://pinecast.com/PLAYER/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'episode',
    { episodeId: 'fd8fd547-b572-4ff7-ae71-b8c944b7a471' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://pinecast.com/x/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471/extra',
  'https://pinecast.com/player/',
  'https://pinecast.com/listen/463fa99c-b84c-464e-95fe-d679dd91c938.mp3',
  'https://pinecast.com/embed/player_playlist/testcast',
  'https://www.pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  'https://evil.test/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://pinecast.com/player/463fa99c-b84c-464e-95fe-d679dd91c938?theme=minimal',
    'https://pinecast.com/player/463fa99c-b84c-464e-95fe-d679dd91c938',
  ],
  [
    'http://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471/',
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  ],
  [
    'https://pinecast.com/PLAYER/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
    'https://pinecast.com/player/fd8fd547-b572-4ff7-ae71-b8c944b7a471',
  ],
]

describe('pinecast', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(pinecast, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(pinecast.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(pinecast, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(pinecast, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(pinecast, [value, expected], true)
    })
  })
})
