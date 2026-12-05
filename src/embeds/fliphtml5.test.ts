import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { fliphtml5 } from './fliphtml5.js'

const playerCases: Array<PlayerCase> = [
  ['https://online.fliphtml5.com/mzsro/jvuq/', 'book', { account: 'mzsro', book: 'jvuq' }],
  ['https://online.fliphtml5.com/klus/ugid/', 'book', { account: 'klus', book: 'ugid' }],
  [
    'https://online.fliphtml5.com/mnzqa/bbjl/#p=1',
    'book',
    { account: 'mnzqa', book: 'bbjl', page: '1' },
  ],
  [
    'https://online.fliphtml5.com/revku/JUNIO-2026-EDICION-224/',
    'book',
    { account: 'revku', book: 'JUNIO-2026-EDICION-224' },
  ],
  [
    'https://online.fliphtml5.com/revku/MARZO_2026_EDICION_221/',
    'book',
    { account: 'revku', book: 'MARZO_2026_EDICION_221' },
  ],
  ['https://online.fliphtml5.com/ActuSF/wgas/', 'book', { account: 'ActuSF', book: 'wgas' }],
  ['http://online.fliphtml5.com/mzsro/jvuq/', 'book', { account: 'mzsro', book: 'jvuq' }],
  [
    'https://online.fliphtml5.com/mzsro/jvuq/#?secret=t5CbQCavWG',
    'book',
    { account: 'mzsro', book: 'jvuq' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://online.fliphtml5.com/klus/ugid', 'book', { account: 'klus', book: 'ugid' }],
]

const refusedPlayerValues: Array<string> = [
  'https://online.fliphtml5.com/mzsro/',
  'https://online.fliphtml5.com/mzsro/jvuq.pdf',
  'https://online.fliphtml5.com/kgxw/wknu/files/large/2.jpg',
  'https://fliphtml5.com/homepage/mzsro/',
  'https://evil.test/mzsro/jvuq/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://online.fliphtml5.com/mzsro/jvuq/#?secret=t5CbQCavWG',
    'https://online.fliphtml5.com/mzsro/jvuq/',
  ],
  [
    'https://online.fliphtml5.com/mzsro/jvuq/?utm_source=x&utm_medium=y#p=1',
    'https://online.fliphtml5.com/mzsro/jvuq/#p=1',
  ],
  ['http://online.fliphtml5.com/mzsro/jvuq/', 'https://online.fliphtml5.com/mzsro/jvuq/'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://online.fliphtml5.com/klus/ugid', 'https://online.fliphtml5.com/klus/ugid/'],
]

describe('fliphtml5', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(fliphtml5, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(fliphtml5.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(fliphtml5, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(fliphtml5, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(fliphtml5, [value, expected], true)
    })
  })
})
