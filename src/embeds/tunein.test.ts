import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { tunein } from './tunein.js'

const playerCases: Array<PlayerCase> = [
  ['https://tunein.com/embed/player/s285269/', 'player', { guideId: 's285269' }],
  ['https://tunein.com/embed/player/p894940/', 'player', { guideId: 'p894940' }],
  ['https://tunein.com/embed/player/t102877112/', 'player', { guideId: 't102877112' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://tunein.com/embed/player/s285269', 'player', { guideId: 's285269' }],
  ['https://tunein.com/EMBED/PLAYER/s285269/', 'player', { guideId: 's285269' }],
]

const refusedPlayerValues: Array<string> = [
  'https://tunein.com/radio/s285269/',
  'https://tunein.com/embed/follow/p950157/?wmode=opaque',
  'https://tunein.com/foo/player/s285269/',
  'https://tunein.com/embed/player/s285269/extra/',
  'https://tunein.com/embed/player/&285269/',
  'https://tunein.com/embed/player/285269/',
  'https://tunein.com/embed/player/S285269/',
  'https://evil.test/embed/player/s285269/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://tunein.com/embed/player/s285269/', 'https://tunein.com/embed/player/s285269/'],
  [
    'https://tunein.com/embed/player/s285269/?autoplay=true',
    'https://tunein.com/embed/player/s285269/',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://tunein.com/EMBED/PLAYER/s285269', 'https://tunein.com/embed/player/s285269/'],
]

describe('tunein', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(tunein, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(tunein.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tunein, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(tunein, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tunein, [value, expected], true)
    })
  })
})
