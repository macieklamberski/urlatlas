import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { dzen } from './dzen.js'

const embedCases: Array<EmbedCase> = [
  ['https://dzen.ru/embed/oW0bt8mcOAAA', 'video', { id: 'oW0bt8mcOAAA' }],
  ['https://dzen.ru/embed/oW0bt8mcOAAA?t=60', 'video', { id: 'oW0bt8mcOAAA', t: '60' }],
  ['https://dzen.ru/embed/vw-kLXE_sRWA', 'video', { id: 'vw-kLXE_sRWA' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://dzen.ru/embed/oW0bt8mcOAAA/', 'video', { id: 'oW0bt8mcOAAA' }],
  ['https://dzen.ru/EMBED/oW0bt8mcOAAA', 'video', { id: 'oW0bt8mcOAAA' }],
  ['https://www.dzen.ru/embed/oW0bt8mcOAAA', 'video', { id: 'oW0bt8mcOAAA' }],
]

const refusedEmbedValues: Array<string> = [
  'https://dzen.ru/embed/',
  'https://dzen.ru/embed/oW0bt8mcOAAA/extra',
  'https://dzen.ru/embed/..%2Fx',
  'https://dzen.ru/x/embed/oW0bt8mcOAAA',
  'https://dzen.ru/video/watch/6a47e3293d9f123299fe806a',
  'https://dzen.ru/news/story/016e953d-d9ca-5a23-8062-e94c7d9f9e0e',
  'https://evil.test/embed/oW0bt8mcOAAA',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://dzen.ru/embed/oW0bt8mcOAAA?from_block=partner&t=60',
    'https://dzen.ru/embed/oW0bt8mcOAAA?t=60',
  ],
  [
    'https://dzen.ru/embed/ob1uPDp8NAAA?from_block=partner&from=zen&mute=1&autoplay=1&tv=0',
    'https://dzen.ru/embed/ob1uPDp8NAAA',
  ],
  ['http://dzen.ru/embed/oW0bt8mcOAAA', 'https://dzen.ru/embed/oW0bt8mcOAAA'],
  ['https://zen.yandex.ru/embed/oW0bt8mcOAAA?t=60', 'https://dzen.ru/embed/oW0bt8mcOAAA?t=60'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://dzen.ru/EMBED/oW0bt8mcOAAA/', 'https://dzen.ru/embed/oW0bt8mcOAAA'],
]

describe('dzen', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(dzen, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(dzen.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dzen, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(dzen, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(dzen, [value, expected], true)
    })
  })
})
