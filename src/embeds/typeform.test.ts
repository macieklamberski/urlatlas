import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { typeform } from './typeform.js'

const playerCases: Array<PlayerCase> = [
  ['https://form.typeform.com/to/MTt3Pw7K', 'form', { formId: 'MTt3Pw7K' }],
  ['https://form.typeform.com/to/bd3tQuXe', 'form', { formId: 'bd3tQuXe' }],
  [
    'https://sessionlab.typeform.com/to/WCfVwJTK',
    'form',
    { scheme: 'https', host: 'sessionlab.typeform.com', formId: 'WCfVwJTK' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://form.typeform.com/to/MTt3Pw7K/', 'form', { formId: 'MTt3Pw7K' }],
]

const refusedPlayerValues: Array<string> = [
  'https://form.typeform.com/TO/MTt3Pw7K',
  'https://form.typeform.com/to',
  'https://form.typeform.com/to/MTt3Pw7K/extra',
  'https://typeform.com/to/MTt3Pw7K',
  'https://www.typeform.com/to/MTt3Pw7K',
  'https://www.typeform.com/explore',
  'https://evil.test/to/MTt3Pw7K',
  'https://typeform.com.evil.test/to/MTt3Pw7K',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://sessionlab.typeform.com/to/WCfVwJTK', 'https://form.typeform.com/to/WCfVwJTK'],
  [
    'https://form.typeform.com/to/MTt3Pw7K?typeform-embed=oembed&typeform-medium=embed-oembed',
    'https://form.typeform.com/to/MTt3Pw7K',
  ],
  ['http://form.typeform.com/to/MTt3Pw7K#name=ada', 'https://form.typeform.com/to/MTt3Pw7K'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://sessionlab.typeform.com/to/WCfVwJTK/', 'https://form.typeform.com/to/WCfVwJTK'],
]

describe('typeform', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(typeform, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(typeform.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(typeform, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(typeform, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(typeform, [value, expected], true)
    })
  })
})
