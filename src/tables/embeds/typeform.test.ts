import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { typeform } from './typeform.js'

const embedCases: Array<EmbedCase> = [
  ['https://form.typeform.com/to/MTt3Pw7K', 'form', { formId: 'MTt3Pw7K' }],
  ['https://form.typeform.com/to/bd3tQuXe', 'form', { formId: 'bd3tQuXe' }],
  [
    'https://sessionlab.typeform.com/to/WCfVwJTK',
    'form',
    { scheme: 'https', host: 'sessionlab.typeform.com', formId: 'WCfVwJTK' },
  ],
  ['https://form.eu.typeform.com/to/MTt3Pw7K', 'form', { formId: 'MTt3Pw7K' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://form.typeform.com/to/MTt3Pw7K/', 'form', { formId: 'MTt3Pw7K' }],
  ['https://form.eu.typeform.com/to/MTt3Pw7K/', 'form', { formId: 'MTt3Pw7K' }],
]

const refusedEmbedValues: Array<string> = [
  'https://form.typeform.com/TO/MTt3Pw7K',
  'https://form.typeform.com/to',
  'https://form.typeform.com/to/MTt3Pw7K/extra',
  'https://form.eu.typeform.com/TO/MTt3Pw7K',
  'https://form.eu.typeform.com/to/MTt3Pw7K/extra',
  'https://typeform.com/to/MTt3Pw7K',
  'https://www.typeform.com/to/MTt3Pw7K',
  'https://www.typeform.com/explore',
  'https://evil.test/to/MTt3Pw7K',
  'https://typeform.com.evil.test/to/MTt3Pw7K',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://sessionlab.typeform.com/to/WCfVwJTK', 'https://form.typeform.com/to/WCfVwJTK'],
  [
    'https://form.typeform.com/to/MTt3Pw7K?typeform-embed=oembed&typeform-medium=embed-oembed',
    'https://form.typeform.com/to/MTt3Pw7K',
  ],
  ['http://form.typeform.com/to/MTt3Pw7K#name=ada', 'https://form.typeform.com/to/MTt3Pw7K'],
  [
    'https://form.eu.typeform.com/to/MTt3Pw7K?typeform-embed=oembed',
    'https://form.eu.typeform.com/to/MTt3Pw7K',
  ],
  ['http://form.eu.typeform.com/to/MTt3Pw7K', 'https://form.eu.typeform.com/to/MTt3Pw7K'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://sessionlab.typeform.com/to/WCfVwJTK/', 'https://form.typeform.com/to/WCfVwJTK'],
  ['https://form.eu.typeform.com/to/MTt3Pw7K/', 'https://form.eu.typeform.com/to/MTt3Pw7K'],
]

describe('typeform', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(typeform, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(typeform.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(typeform, [value, expected], false)
  })

  it('should build the EU embed of a form', () => {
    const value = typeform.buildUrl(
      'form',
      { formId: 'MTt3Pw7K' },
      { select: (row) => row.variant === 'eu' },
    )

    expect(value).toBe('https://form.eu.typeform.com/to/MTt3Pw7K')
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(typeform, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(typeform, [value, expected], true)
    })
  })
})
