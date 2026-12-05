import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { mediaccc } from './mediaccc.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
    'talk',
    { slug: 'why2025-23-tic-80-byte-jam' },
  ],
  [
    'https://media.ccc.de/v/MRMCD2014_-_6034_-__-_grossbaustelle_ber_-_201409051730_-_keynote_-_dodger/oembed',
    'talk',
    { slug: 'MRMCD2014_-_6034_-__-_grossbaustelle_ber_-_201409051730_-_keynote_-_dodger' },
  ],
  [
    'https://app.media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
    'talk',
    { scheme: 'https', host: 'app.media.ccc.de', slug: 'why2025-23-tic-80-byte-jam' },
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam',
    'talk',
    { scheme: 'https', host: 'media.ccc.de', slug: 'why2025-23-tic-80-byte-jam' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed/',
    'talk',
    { slug: 'why2025-23-tic-80-byte-jam' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://media.ccc.de/c/38c3',
  'https://media.ccc.de/V/why2025-23-tic-80-byte-jam/OEMBED',
  'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed/extra',
  'https://media.ccc.de/x/v/why2025-23-tic-80-byte-jam/oembed',
  'https://cdn.media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  'https://evil.test/v/why2025-23-tic-80-byte-jam/oembed',
  'https://media.ccc.de.evil.test/v/why2025-23-tic-80-byte-jam/oembed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed?utm_source=feed',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
  [
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed#t=754',
  ],
  [
    'https://app.media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
  [
    'http://media.ccc.de/v/why2025-23-tic-80-byte-jam',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://app.media.ccc.de/v/why2025-23-tic-80-byte-jam/',
    'https://media.ccc.de/v/why2025-23-tic-80-byte-jam/oembed',
  ],
]

describe('mediaccc', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(mediaccc, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(mediaccc.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(mediaccc, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(mediaccc, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(mediaccc, [value, expected], true)
    })
  })
})
