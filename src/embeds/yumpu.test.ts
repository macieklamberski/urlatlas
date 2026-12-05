import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { yumpu } from './yumpu.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
    'document',
    { locale: 'de', hash: 'z4xYaRXnsDqwc2GE' },
  ],
  [
    'https://www.yumpu.com/DE/embed/view/z4xYaRXnsDqwc2GE',
    'document',
    { locale: 'DE', hash: 'z4xYaRXnsDqwc2GE' },
  ],
  [
    'https://www.yumpu.com/es/document/embed/HItJxtpSy3tdyhFd',
    'document',
    { locale: 'es', hash: 'HItJxtpSy3tdyhFd' },
  ],
  ['https://www.yumpu.com/embed/view/z4xYaRXnsDqwc2GE', 'document', { hash: 'z4xYaRXnsDqwc2GE' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE/',
    'document',
    { locale: 'de', hash: 'z4xYaRXnsDqwc2GE' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.yumpu.com/xx/embed/view/z4xYaRXnsDqwc2GE',
  'https://www.yumpu.com/x%2Fde/embed/view/z4xYaRXnsDqwc2GE',
  'https://www.yumpu.com/de/embed/view/',
  'https://www.yumpu.com/de/embed/other/z4xYaRXnsDqwc2GE',
  'https://www.yumpu.com/de/document/view/71235096/sukultur-2026',
  'https://www.yumpu.com/de/user/sukultur',
  'https://players.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
  'https://www.yumpu.com.evil.test/de/embed/view/z4xYaRXnsDqwc2GE',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE?utm_source=newsletter',
    'https://www.yumpu.com/de/embed/view/z4xYaRXnsDqwc2GE',
  ],
  [
    'https://www.yumpu.com/es/document/embed/HItJxtpSy3tdyhFd',
    'https://www.yumpu.com/es/embed/view/HItJxtpSy3tdyhFd',
  ],
  [
    'https://www.yumpu.com/embed/view/z4xYaRXnsDqwc2GE',
    'https://www.yumpu.com/en/embed/view/z4xYaRXnsDqwc2GE',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://yumpu.com/fr/embed/view/z4xYaRXnsDqwc2GE',
    'https://www.yumpu.com/fr/embed/view/z4xYaRXnsDqwc2GE',
  ],
]

describe('yumpu', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(yumpu, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(yumpu.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(yumpu, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(yumpu, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(yumpu, [value, expected], true)
    })
  })
})
