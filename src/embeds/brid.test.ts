import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { brid } from './brid.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://services.brid.tv/services/iframe/video/755958/26602',
    'video',
    { id: '755958', player: '26602' },
  ],
  [
    'https://services.brid.tv/services/iframe/video/820211/23442',
    'video',
    { id: '820211', player: '23442' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://services.brid.tv/services/iframe/video/755958/26602/',
    'video',
    { id: '755958', player: '26602' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://services.brid.tv/services/iframe/video/755958',
  'https://services.brid.tv/player/build/brid.min.js',
  'https://evil.test/services/iframe/video/755958/26602',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://services.brid.tv/services/iframe/video/755940/26602',
    'https://services.brid.tv/services/iframe/video/755940/26602',
  ],
  [
    'https://services.brid.tv/services/iframe/video/755958/26602?autoplay=1',
    'https://services.brid.tv/services/iframe/video/755958/26602',
  ],
  [
    'https://services.brid.tv/services/iframe/video/755958%2Fx/26602',
    'https://services.brid.tv/services/iframe/video/755958%2Fx/26602',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://services.brid.tv/SERVICES/IFRAME/VIDEO/755958/26602',
    'https://services.brid.tv/services/iframe/video/755958/26602',
  ],
]

describe('brid', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(brid, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(brid.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(brid, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(brid, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(brid, [value, expected], true)
    })
  })
})
