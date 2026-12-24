import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { simplecast } from './simplecast.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://player.bleav.com/?episode=2c0f2400-25d3-4908-af33-406a8ef4c5f0',
    'episode',
    { episodeId: '2c0f2400-25d3-4908-af33-406a8ef4c5f0' },
  ],
  ['https://embed.simplecast.com/fc9a4d22', 'episode', { legacyId: 'fc9a4d22' }],
  ['http://embed.simplecast.com/fc9a4d22?color=fff', 'episode', { legacyId: 'fc9a4d22' }],
  ['https://simplecast.com/e/1234567', 'episode', { legacyNumber: '1234567' }],
  ['https://simplecast.com/e/144908?style=light', 'episode', { legacyNumber: '144908' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://embed.simplecast.com/fc9a4d22/', 'episode', { legacyId: 'fc9a4d22' }],
]

const refusedEmbedValues: Array<string> = [
  'https://embed.simplecast.com/x-a1b2c3d4',
  'https://embed.simplecast.com/ab%2Fc3d',
  'https://embed.simplecast.com/06de288b-8b48-49a1-8de1-32cedc5a2ee9',
  'https://player.simplecast.com/..%2Fa1b2c3d4',
  'https://player.bleav.com/',
  'https://player.bleav.com/?episode=latest',
  'https://simplecast.com/pricing',
  'https://simplecast.com/e/abc123',
  'https://simplecast.com/',
  'https://simplecast.com.evil.test/e/1234567',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.simplecast.com/06de288b-8b48-49a1-8de1-32cedc5a2ee9?dark=false',
    'https://player.simplecast.com/06de288b-8b48-49a1-8de1-32cedc5a2ee9',
  ],
  [
    'https://play.simplecast.com/ac66d04c-a132-40b5-8f30-bd1f277b5521',
    'https://player.simplecast.com/ac66d04c-a132-40b5-8f30-bd1f277b5521',
  ],
  [
    'https://player.bleav.com/?episode=2c0f2400-25d3-4908-af33-406a8ef4c5f0',
    'https://player.simplecast.com/2c0f2400-25d3-4908-af33-406a8ef4c5f0',
  ],
  ['http://embed.simplecast.com/fc9a4d22?color=fff', 'https://embed.simplecast.com/fc9a4d22'],
  ['https://simplecast.com/e/144908?style=light', 'https://simplecast.com/e/144908'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://embed.simplecast.com/fc9a4d22/', 'https://embed.simplecast.com/fc9a4d22'],
]

describe('simplecast', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(simplecast, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(simplecast.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(simplecast, [value, expected], false)
  })

  it('should build the embed from an episode id', () => {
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
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(simplecast, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(simplecast, [value, expected], true)
    })
  })
})
