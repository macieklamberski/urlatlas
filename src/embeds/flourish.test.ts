import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { flourish } from './flourish.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://flo.uri.sh/visualisation/29132382/embed',
    'graphic',
    { kind: 'visualisation', id: '29132382' },
  ],
  ['https://flo.uri.sh/story/3641056/embed', 'graphic', { kind: 'story', id: '3641056' }],
  [
    'https://public.flourish.studio/visualisation/29541520/embed',
    'graphic',
    { kind: 'visualisation', id: '29541520' },
  ],
  [
    'https://public.flourish.studio/visualisation/29132382/',
    'graphic',
    { kind: 'visualisation', id: '29132382' },
  ],
  ['https://public.flourish.studio/story/439516/', 'graphic', { kind: 'story', id: '439516' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://public.flourish.studio/visualisation/29132382',
    'graphic',
    { kind: 'visualisation', id: '29132382' },
  ],
  [
    'https://flo.uri.sh/visualisation/29132382/EMBED',
    'graphic',
    { kind: 'visualisation', id: '29132382' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://public.flourish.studio/resources/embed.js',
  'https://public.flourish.studio/visualisation/29512053/thumbnail',
  'https://flo.uri.sh/visualisation/23615853/',
  'https://flo.uri.sh/visualisation/29132382/embed/extra',
  'https://evil.test/visualisation/29132382/embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://flo.uri.sh/visualisation/18458742/embed?auto=1',
    'https://flo.uri.sh/visualisation/18458742/embed',
  ],
  [
    'https://flo.uri.sh/visualisation/29310925/embed#?secret=aBcD1234',
    'https://flo.uri.sh/visualisation/29310925/embed',
  ],
  [
    'https://public.flourish.studio/visualisation/29541520/embed',
    'https://flo.uri.sh/visualisation/29541520/embed',
  ],
  [
    'https://public.flourish.studio/visualisation/23615853/?utm_source=embed&utm_campaign=visualisation/23615853',
    'https://flo.uri.sh/visualisation/23615853/embed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://public.flourish.studio/story/3641056', 'https://flo.uri.sh/story/3641056/embed'],
]

describe('flourish', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(flourish, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(flourish.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(flourish, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(flourish, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(flourish, [value, expected], true)
    })
  })
})
