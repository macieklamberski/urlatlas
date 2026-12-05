import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { simplecast } from './simplecast.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://player.simplecast.com/e720e8de-94c2-4c89-a588-4fa1535f3cde',
    'episode',
    { episodeId: 'e720e8de-94c2-4c89-a588-4fa1535f3cde' },
  ],
  [
    'https://player.simplecast.com/06de288b-8b48-49a1-8de1-32cedc5a2ee9?dark=false',
    'episode',
    { episodeId: '06de288b-8b48-49a1-8de1-32cedc5a2ee9' },
  ],
  [
    'https://play.simplecast.com/ac66d04c-a132-40b5-8f30-bd1f277b5521',
    'episode',
    { episodeId: 'ac66d04c-a132-40b5-8f30-bd1f277b5521' },
  ],
  ['https://embed.simplecast.com/fc9a4d22', 'episode', { legacyId: 'fc9a4d22' }],
  ['http://embed.simplecast.com/fc9a4d22?color=fff', 'episode', { legacyId: 'fc9a4d22' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://embed.simplecast.com/fc9a4d22/', 'episode', { legacyId: 'fc9a4d22' }],
]

const refusedPlayerValues: Array<string> = [
  'https://embed.simplecast.com/x-a1b2c3d4',
  'https://embed.simplecast.com/ab%2Fc3d',
  'https://embed.simplecast.com/06de288b-8b48-49a1-8de1-32cedc5a2ee9',
  'https://player.simplecast.com/..%2Fa1b2c3d4',
  'https://simplecast.com/pricing',
  'https://simplecast.com/',
  'https://simplecast.com.evil.test/e/1234567',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.simplecast.com/06de288b-8b48-49a1-8de1-32cedc5a2ee9?dark=false',
    'https://player.simplecast.com/06de288b-8b48-49a1-8de1-32cedc5a2ee9',
  ],
  [
    'https://play.simplecast.com/ac66d04c-a132-40b5-8f30-bd1f277b5521',
    'https://player.simplecast.com/ac66d04c-a132-40b5-8f30-bd1f277b5521',
  ],
  ['http://embed.simplecast.com/fc9a4d22?color=fff', 'https://embed.simplecast.com/fc9a4d22'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://embed.simplecast.com/fc9a4d22/', 'https://embed.simplecast.com/fc9a4d22'],
]

describe('simplecast', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(simplecast, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(simplecast.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(simplecast, [value, expected], false)
  })

  it('should build the player from an episode id', () => {
    const value = { episodeId: 'e720e8de-94c2-4c89-a588-4fa1535f3cde' }
    const expected = 'https://player.simplecast.com/e720e8de-94c2-4c89-a588-4fa1535f3cde'

    expect(simplecast.buildUrl('episode', value)).toBe(expected)
  })

  it('should build the retired embed URL from a legacy id', () => {
    const value = { legacyId: 'fc9a4d22' }
    const expected = 'https://embed.simplecast.com/fc9a4d22'

    expect(simplecast.buildUrl('episode', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(simplecast, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(simplecast, [value, expected], true)
    })
  })
})
