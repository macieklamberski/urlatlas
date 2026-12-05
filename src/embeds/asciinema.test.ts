import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { asciinema } from './asciinema.js'

const playerCases: Array<PlayerCase> = [
  ['https://asciinema.org/a/14/iframe', 'recording', { id: '14' }],
  ['https://asciinema.org/a/14.js', 'recording', { scheme: 'https', id: '14' }],
  [
    'https://asciinema.org/a/BPHdyM6hxcqK0smZc4sq2MxOc',
    'recording',
    { scheme: 'https', id: 'BPHdyM6hxcqK0smZc4sq2MxOc' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://asciinema.org/a/14/iframe/', 'recording', { id: '14' }],
]

const refusedPlayerValues: Array<string> = [
  'https://asciinema.org/a/14/comments',
  'https://asciinema.org/a/14.json',
  'https://asciinema.org/x/a/14',
  'https://asciinema.org/a/x/a/abc123.js',
  'https://asciinema.org/a/..%2Fsettings.svg',
  'https://evil.test/a/14',
  'https://evil.test/a/abc123.js',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://asciinema.org/a/14/iframe', 'https://asciinema.org/a/14/iframe'],
  ['https://asciinema.org/a/14.js?autoplay=1', 'https://asciinema.org/a/14/iframe'],
  [
    'https://asciinema.org/a/oKB78YxZxggoyl2ruKPJcY1zO.svg',
    'https://asciinema.org/a/oKB78YxZxggoyl2ruKPJcY1zO/iframe',
  ],
  ['https://asciinema.org/a/14.png', 'https://asciinema.org/a/14/iframe'],
  [
    'https://asciinema.org/a/RfVtJfuoplCMZd50vESXbOAFR',
    'https://asciinema.org/a/RfVtJfuoplCMZd50vESXbOAFR/iframe',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://asciinema.org/A/14/IFRAME', 'https://asciinema.org/a/14/iframe'],
]

describe('asciinema', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(asciinema, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(asciinema.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(asciinema, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(asciinema, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(asciinema, [value, expected], true)
    })
  })
})
