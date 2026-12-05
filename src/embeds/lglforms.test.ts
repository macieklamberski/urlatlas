import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { lglforms } from './lglforms.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A',
    'form',
    { key: 'F55Z_RZ2NPkjQX0XoghR5A' },
  ],
  [
    'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A.js',
    'form',
    { key: 'F55Z_RZ2NPkjQX0XoghR5A' },
  ],
  [
    'https://secure.lglforms.com/form_engine/s/_-sfOGcRLLnCbi71zCVkIA.js',
    'form',
    { key: '_-sfOGcRLLnCbi71zCVkIA' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A/',
    'form',
    { key: 'F55Z_RZ2NPkjQX0XoghR5A' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://secure.lglforms.com/x/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A',
  'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A/extra',
  'https://secure.lglforms.com/FORM_ENGINE/S/F55Z_RZ2NPkjQX0XoghR5A',
  'https://evil.test/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A.js',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A?origin=https%3A%2F%2Fexample.com%2Fpost',
    'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A',
  ],
  [
    'https://secure.lglforms.com/form_engine/s/_-sfOGcRLLnCbi71zCVkIA.js',
    'https://secure.lglforms.com/form_engine/s/_-sfOGcRLLnCbi71zCVkIA',
  ],
  [
    'http://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A',
    'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A',
  ],
]

describe('lglforms', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(lglforms, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(lglforms.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(lglforms, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(lglforms, [value, key, params], true)
    })
  })
})
