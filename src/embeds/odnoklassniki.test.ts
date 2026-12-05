import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { odnoklassniki } from './odnoklassniki.js'

const playerCases: Array<PlayerCase> = [
  ['https://ok.ru/videoembed/8898612431423', 'video', { id: '8898612431423' }],
  [
    'https://m.ok.ru/videoembed/36463446577',
    'video',
    { scheme: 'https', host: 'm.ok.ru', id: '36463446577' },
  ],
  [
    'https://odnoklassniki.ru/videoembed/8898612431423',
    'video',
    { scheme: 'https', host: 'odnoklassniki.ru', id: '8898612431423' },
  ],
  [
    'https://ok.ru/video/8898612431423',
    'video',
    { scheme: 'https', host: 'ok.ru', id: '8898612431423' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://ok.ru/VideoEmbed/36463446577', 'video', { id: '36463446577' }],
  ['https://ok.ru/videoembed/8898612431423/', 'video', { id: '8898612431423' }],
  ['https://www.ok.ru/videoembed/8898612431423', 'video', { id: '8898612431423' }],
  [
    'https://www.odnoklassniki.ru/videoembed/8898612431423',
    'video',
    { scheme: 'https', host: 'odnoklassniki.ru', id: '8898612431423' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://ok.ru/videoembed/',
  'https://ok.ru/videoembed/36463446577/extra',
  'https://ok.ru/x/videoembed/36463446577',
  'https://evil.test/videoembed/36463446577',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://ok.ru/videoembed/36463446577?nochat=1&autoplay=1',
    'https://ok.ru/videoembed/36463446577',
  ],
  ['http://ok.ru/videoembed/36463446577', 'https://ok.ru/videoembed/36463446577'],
  ['https://m.ok.ru/videoembed/36463446577', 'https://ok.ru/videoembed/36463446577'],
  ['http://odnoklassniki.ru/videoembed/8898612431423', 'https://ok.ru/videoembed/8898612431423'],
  ['https://ok.ru/video/8898612431423', 'https://ok.ru/videoembed/8898612431423'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://ok.ru/VideoEmbed/36463446577', 'https://ok.ru/videoembed/36463446577'],
  [
    'https://www.odnoklassniki.ru/videoembed/8898612431423',
    'https://ok.ru/videoembed/8898612431423',
  ],
]

describe('odnoklassniki', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(odnoklassniki, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(odnoklassniki.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(odnoklassniki, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(odnoklassniki, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(odnoklassniki, [value, expected], true)
    })
  })
})
