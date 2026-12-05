import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { wordwall } from './wordwall.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://wordwall.net/embed/79f873e001b84886aba4cb63e7c9f6e4',
    'activity',
    { id: '79f873e001b84886aba4cb63e7c9f6e4' },
  ],
  [
    'https://wordwall.net/embed/79f873e001b84886aba4cb63e7c9f6e4?templateId=3',
    'activity',
    { id: '79f873e001b84886aba4cb63e7c9f6e4', templateId: '3' },
  ],
  [
    'https://wordwall.net/pl/embed/4f37d8201dea4a218f20e24bf5a6b622',
    'activity',
    { locale: 'pl', id: '4f37d8201dea4a218f20e24bf5a6b622' },
  ],
  [
    'https://wordwall.net/fil/embed/d4e3c25ffe7545a19a8b0cd802f68f4d',
    'activity',
    { locale: 'fil', id: 'd4e3c25ffe7545a19a8b0cd802f68f4d' },
  ],
  [
    'https://wordwall.net/embed/play/65121/614/434',
    'activity',
    { idStart: '65121', idEnd: '614', check: '434' },
  ],
  [
    'https://wordwall.net/embed/d4e3c25ffe7545a19a8b0cd802f68f4d&a=1',
    'activity',
    { id: 'd4e3c25ffe7545a19a8b0cd802f68f4d', rest: 'a=1' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.wordwall.net/embed/play/65121/614/434',
    'activity',
    { idStart: '65121', idEnd: '614', check: '434' },
  ],
  [
    'https://wordwall.net/EMBED/79f873e001b84886aba4cb63e7c9f6e4/',
    'activity',
    { id: '79f873e001b84886aba4cb63e7c9f6e4' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://wordwall.net/embed/deadzone',
  'https://wordwall.net/embed/preview',
  'https://wordwall.net/xx/embed/d4e3c25ffe7545a19a8b0cd802f68f4d',
  'https://wordwall.net/es&x=b/embed/d4e3c25ffe7545a19a8b0cd802f68f4d',
  'https://wordwall.net/play/d4e3c25ffe7545a19a8b0cd802f68f4d',
  'https://wordwall.net/es/resource/3251143/english/what-are-they-doing-now',
  'https://wordwall.net/embed/play/65121/614',
  'https://wordwall.net/de/play/65121/614/434',
  'https://wordwall.net/de/embed/play/65121/614/434',
  'https://screens.cdn.wordwall.net/embed/play/65121/614/434',
  'https://evil.test/embed/d4e3c25ffe7545a19a8b0cd802f68f4d',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://wordwall.net/embed/79f873e001b84886aba4cb63e7c9f6e4?themeId=1&templateId=3&fontStackId=0',
    'https://wordwall.net/embed/79f873e001b84886aba4cb63e7c9f6e4?templateId=3',
  ],
  [
    'https://wordwall.net/pl/embed/4f37d8201dea4a218f20e24bf5a6b622?themeId=52&templateId=8',
    'https://wordwall.net/pl/embed/4f37d8201dea4a218f20e24bf5a6b622?templateId=8',
  ],
  [
    'https://wordwall.net/embed/d4e3c25ffe7545a19a8b0cd802f68f4d?templateId=22&utm_source=lesson',
    'https://wordwall.net/embed/d4e3c25ffe7545a19a8b0cd802f68f4d?templateId=22',
  ],
  [
    'https://wordwall.net/embed/d4e3c25ffe7545a19a8b0cd802f68f4d&a=1',
    'https://wordwall.net/embed/d4e3c25ffe7545a19a8b0cd802f68f4d',
  ],
  [
    'https://wordwall.net/embed/play/65121/614/434?themeId=1',
    'https://wordwall.net/embed/play/65121/614/434',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.wordwall.net/embed/play/65121/614/434',
    'https://wordwall.net/embed/play/65121/614/434',
  ],
  [
    'https://wordwall.net/EMBED/79f873e001b84886aba4cb63e7c9f6e4/',
    'https://wordwall.net/embed/79f873e001b84886aba4cb63e7c9f6e4',
  ],
]

describe('wordwall', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(wordwall, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(wordwall.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(wordwall, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(wordwall, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(wordwall, [value, expected], true)
    })
  })
})
