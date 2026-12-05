import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { dzen } from './dzen.js'

const playerCases: Array<PlayerCase> = [
  ['https://dzen.ru/embed/oW0bt8mcOAAA', 'video', { id: 'oW0bt8mcOAAA' }],
  ['https://dzen.ru/embed/oW0bt8mcOAAA?t=60', 'video', { id: 'oW0bt8mcOAAA', t: '60' }],
  ['https://dzen.ru/embed/vw-kLXE_sRWA', 'video', { id: 'vw-kLXE_sRWA' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://dzen.ru/embed/oW0bt8mcOAAA/', 'video', { id: 'oW0bt8mcOAAA' }],
  ['https://dzen.ru/EMBED/oW0bt8mcOAAA', 'video', { id: 'oW0bt8mcOAAA' }],
  ['https://www.dzen.ru/embed/oW0bt8mcOAAA', 'video', { id: 'oW0bt8mcOAAA' }],
]

const refusedPlayerValues: Array<string> = [
  'https://dzen.ru/embed/',
  'https://dzen.ru/embed/oW0bt8mcOAAA/extra',
  'https://dzen.ru/embed/..%2Fx',
  'https://dzen.ru/x/embed/oW0bt8mcOAAA',
  'https://dzen.ru/video/watch/6a47e3293d9f123299fe806a',
  'https://dzen.ru/news/story/016e953d-d9ca-5a23-8062-e94c7d9f9e0e',
  'https://evil.test/embed/oW0bt8mcOAAA',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://dzen.ru/EMBED/oW0bt8mcOAAA/', 'https://dzen.ru/embed/oW0bt8mcOAAA'],
]

describe('dzen', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(dzen, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(dzen.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dzen, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(dzen, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(dzen, [value, expected], true)
    })
  })
})
