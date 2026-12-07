import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { megatv } from './megatv.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.megatv.com/embed/?p=2020687366', 'video', { post: '687366' }],
  ['http://www.megatv.com/embed/?p=38626813', 'video', { id: '38626813' }],
  ['https://www.megatv.com/embed/?p=2020evil', 'video', { id: '2020evil' }],
  ['https://www.megatv.com/embed/?p=202032750', 'video', { id: '202032750' }],
  ['https://www.megatv.com/?p=687366', 'video', { post: '687366' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://megatv.com/embed/?p=2020687366', 'video', { post: '687366' }],
  ['https://www.megatv.com/embed?p=2020687366', 'video', { post: '687366' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.megatv.com/embed/',
  'https://www.megatv.com/?p=evil',
  'https://www.megatv.com/?p=32750',
  'https://www.megatv.com/EMBED/?p=2020687366',
  'https://www.megatv.com/embed/?P=2020687366',
  'https://evil.test/embed/?p=2020687366',
  'https://www.megatv.com.evil.test/embed/?p=2020687366',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.megatv.com/embed/?p=2020747515&autoplay=1',
    'https://www.megatv.com/embed/?p=2020747515',
  ],
  ['http://www.megatv.com/embed/?p=2020687366', 'https://www.megatv.com/embed/?p=2020687366'],
  ['https://www.megatv.com/embed/?p=evil', 'https://www.megatv.com/embed/?p=evil'],
  ['https://www.megatv.com/?p=687366', 'https://www.megatv.com/embed/?p=2020687366'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://megatv.com/embed/?p=2020687366', 'https://www.megatv.com/embed/?p=2020687366'],
  ['https://www.megatv.com/embed?p=2020687366', 'https://www.megatv.com/embed/?p=2020687366'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.megatv.com/embed/?p=2020687366', 'https://www.megatv.com/?p=687366'],
  ['https://megatv.com/embed?p=2020747515&autoplay=1', 'https://www.megatv.com/?p=747515'],
  ['https://www.megatv.com/embed/?p=20202590972', 'https://www.megatv.com/?p=2590972'],
]

const pagelessEmbedValues: Array<string> = [
  'https://www.megatv.com/embed/?p=38626813',
  'https://www.megatv.com/embed/?p=2020evil',
  'https://www.megatv.com/embed/?p=202032750',
]

describe('megatv', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(megatv, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(megatv.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(megatv, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(megatv.getPageUrl(value)).toBe(expected)
  })

  it.each(pagelessEmbedValues)('should build no page for %s', (value) => {
    expect(megatv.getPageUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(megatv, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(megatv, [value, expected], true)
    })
  })
})
