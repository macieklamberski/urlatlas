import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { piktochart } from './piktochart.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy',
    'infographic',
    { uid: '30289406-new-piktochart-copy' },
  ],
  [
    'https://create.piktochart.com/embed/41b63792605e-energy-survey',
    'infographic',
    { uid: '41b63792605e-energy-survey' },
  ],
  [
    'https://create.piktochart.com/embed/30289406-NEW-PIKTOCHART-COPY',
    'infographic',
    { uid: '30289406-NEW-PIKTOCHART-COPY' },
  ],
  [
    'https://magic.piktochart.com/embed/22324966-santos-imperiet',
    'infographic',
    { uid: '22324966-santos-imperiet' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy/',
    'infographic',
    { uid: '30289406-new-piktochart-copy' },
  ],
  [
    'https://create.piktochart.com/EMBED/30289406-new-piktochart-copy',
    'infographic',
    { uid: '30289406-new-piktochart-copy' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://create.piktochart.com/embed/',
  'https://create.piktochart.com/embed/30289406-new-piktochart-copy/extra',
  'https://create.piktochart.com/embedz/30289406-new-piktochart-copy',
  'https://create.piktochart.com/x/embed/30289406-new-piktochart-copy',
  'https://create.piktochart.com/loading.gif',
  'https://evil.test/embed/30289406-new-piktochart-copy',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy?utm_source=newsletter',
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy',
  ],
  [
    'https://magic.piktochart.com/embed/22263200-media',
    'https://create.piktochart.com/embed/22263200-media',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy/',
    'https://create.piktochart.com/embed/30289406-new-piktochart-copy',
  ],
]

describe('piktochart', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(piktochart, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(piktochart.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(piktochart, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(piktochart, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(piktochart, [value, expected], true)
    })
  })
})
