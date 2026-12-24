import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { traileraddict } from './traileraddict.js'

const embedCases: Array<EmbedCase> = [
  ['https://traileraddict.com/iframe.php?id=20301', 'video', { id: '20301' }],
  ['https://traileraddict.com/emd/13259', 'video', { id: '13259' }],
  ['https://traileraddict.com/emb/15437', 'video', { id: '15437' }],
  ['https://traileraddict.com/emd/13259a', 'video', { id: '13259a' }],
  [
    'https://traileraddict.com/watch/13259/untitled/trailer',
    'video',
    { id: '13259', slug: 'untitled', kind: 'trailer' },
  ],
  ['https://traileraddict.com/watch/13259', 'video', { id: '13259' }],
  ['http://v.traileraddict.com/96331', 'video', { id: '96331' }],
  ['https://v.traileraddict.com/119230a', 'video', { id: '119230a' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['http://www.traileraddict.com/emd/13259', 'video', { id: '13259' }],
  ['https://www.traileraddict.com/iframe.php?id=13259', 'video', { id: '13259' }],
  ['https://traileraddict.com/IFRAME.PHP?id=13259', 'video', { id: '13259' }],
  ['https://traileraddict.com/EMD/13259', 'video', { id: '13259' }],
]

const refusedEmbedValues: Array<string> = [
  'https://traileraddict.com/iframe.php',
  'https://traileraddict.com/emx/13259',
  'https://traileraddict.com/emd/',
  'https://traileraddict.com/emd/13259/extra',
  'https://traileraddict.com/119230',
  'https://v.traileraddict.com/',
  'https://v.traileraddict.com/119230/extra',
  'https://evil.test/emd/20301',
  'https://traileraddict.com.evil.test/emd/20301',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://traileraddict.com/iframe.php?id=11188&autoplay=1&utm_source=feed',
    'https://traileraddict.com/iframe.php?id=11188',
  ],
  ['http://traileraddict.com/iframe.php?id=13259', 'https://traileraddict.com/iframe.php?id=13259'],
  ['https://traileraddict.com/emd/13259', 'https://traileraddict.com/iframe.php?id=13259'],
  ['https://traileraddict.com/emb/15437', 'https://traileraddict.com/iframe.php?id=15437'],
  [
    'https://traileraddict.com/watch/15437/avatar/international-trailer',
    'https://traileraddict.com/iframe.php?id=15437',
  ],
  ['http://v.traileraddict.com/96331', 'https://traileraddict.com/iframe.php?id=96331'],
  ['https://v.traileraddict.com/104947#t=5', 'https://traileraddict.com/iframe.php?id=104947'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://www.traileraddict.com/emd/13259', 'https://traileraddict.com/iframe.php?id=13259'],
  [
    'https://traileraddict.com/IFRAME.PHP?id=13259',
    'https://traileraddict.com/iframe.php?id=13259',
  ],
  ['https://traileraddict.com/EMD/13259', 'https://traileraddict.com/iframe.php?id=13259'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://traileraddict.com/iframe.php?id=13259', 'https://traileraddict.com/watch/13259'],
]

describe('traileraddict', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(traileraddict, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(traileraddict.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(traileraddict, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(traileraddict.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(traileraddict, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(traileraddict, [value, expected], true)
    })
  })
})
