import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { lglforms } from './lglforms.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A/',
    'form',
    { key: 'F55Z_RZ2NPkjQX0XoghR5A' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://secure.lglforms.com/x/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A',
  'https://secure.lglforms.com/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A/extra',
  'https://secure.lglforms.com/FORM_ENGINE/S/F55Z_RZ2NPkjQX0XoghR5A',
  'https://evil.test/form_engine/s/F55Z_RZ2NPkjQX0XoghR5A.js',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(lglforms, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(lglforms.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(lglforms, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(lglforms, [value, key, params], true)
    })
  })
})
