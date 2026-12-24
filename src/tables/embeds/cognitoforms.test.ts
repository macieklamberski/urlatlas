import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { cognitoforms } from './cognitoforms.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48',
    'form',
    { orgKey: 'yExCAh1c_E2nq69zMpV9RA', formNumber: '48' },
  ],
  [
    'https://www.cognitoforms.com/f/n54Zqftbdk2-_K7h6oGZlg/79',
    'form',
    { orgKey: 'n54Zqftbdk2-_K7h6oGZlg', formNumber: '79' },
  ],
  [
    'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48?entry=%7B%22Name%22%3A%22Jane%22%7D',
    'form',
    { orgKey: 'yExCAh1c_E2nq69zMpV9RA', formNumber: '48', entry: '{"Name":"Jane"}' },
  ],
  [
    'https://services.cognitoforms.com/f/udBVZe3Z5EWT79cmnukmOA/2',
    'form',
    {
      scheme: 'https',
      host: 'services.cognitoforms.com',
      orgKey: 'udBVZe3Z5EWT79cmnukmOA',
      formNumber: '2',
    },
  ],
  [
    'https://services.cognitoforms.com/f/udBVZe3Z5EWT79cmnukmOA?id=2',
    'form',
    {
      scheme: 'https',
      host: 'services.cognitoforms.com',
      orgKey: 'udBVZe3Z5EWT79cmnukmOA',
      formNumber: '2',
    },
  ],
  [
    'https://cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48',
    'form',
    {
      scheme: 'https',
      host: 'cognitoforms.com',
      orgKey: 'yExCAh1c_E2nq69zMpV9RA',
      formNumber: '48',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.cognitoforms.com/F/yExCAh1c_E2nq69zMpV9RA/48',
    'form',
    { orgKey: 'yExCAh1c_E2nq69zMpV9RA', formNumber: '48' },
  ],
  [
    'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48/',
    'form',
    { orgKey: 'yExCAh1c_E2nq69zMpV9RA', formNumber: '48' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://services.cognitoforms.com/f/?id=2',
  'https://services.cognitoforms.com/f/udBVZe3Z5EWT79cmnukmOA',
  'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48/extra',
  'https://www.cognitoforms.com/notaroute/yExCAh1c_E2nq69zMpV9RA/48',
  'https://www.cognitoforms.com/f/seamless.js',
  'https://www.cognitoforms.com/s/n54Zqftbdk2-_K7h6oGZlg',
  'https://files.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48',
  'https://evil.test/f/yExCAh1c_E2nq69zMpV9RA/48',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://services.cognitoforms.com/f/udBVZe3Z5EWT79cmnukmOA?id=2',
    'https://www.cognitoforms.com/f/udBVZe3Z5EWT79cmnukmOA/2',
  ],
  [
    'https://services.cognitoforms.com/f/udBVZe3Z5EWT79cmnukmOA/2',
    'https://www.cognitoforms.com/f/udBVZe3Z5EWT79cmnukmOA/2',
  ],
  [
    'http://cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48',
    'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48',
  ],
  [
    'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48?entry=%7B%7D&utm_source=post',
    'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48?entry={}',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.cognitoforms.com/F/yExCAh1c_E2nq69zMpV9RA/48/',
    'https://www.cognitoforms.com/f/yExCAh1c_E2nq69zMpV9RA/48',
  ],
]

describe('cognitoforms', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(cognitoforms, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(cognitoforms.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(cognitoforms, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(cognitoforms, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(cognitoforms, [value, expected], true)
    })
  })
})
