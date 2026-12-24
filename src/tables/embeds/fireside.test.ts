import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { fireside } from './fireside.js'

const embedCases: Array<EmbedCase> = [
  ['https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g', 'episode', { token: 'N8LaNbQY+MI2PkJ2g' }],
  [
    'https://player.fireside.fm/v2/ygwv5uru+zQL7_-bH',
    'episode',
    { version: 'v2', token: 'ygwv5uru+zQL7_-bH' },
  ],
  [
    'https://player.fireside.fm/v4/N8LaNbQY+MI2PkJ2g',
    'episode',
    { version: 'v4', token: 'N8LaNbQY+MI2PkJ2g' },
  ],
  [
    'https://player.fireside.fm/V3/N8LaNbQY+MI2PkJ2g',
    'episode',
    { version: 'V3', token: 'N8LaNbQY+MI2PkJ2g' },
  ],
  [
    'https://fireside.fm/player/v2/DiNRb69N+Dagp3z15',
    'episode',
    { version: 'v2', token: 'DiNRb69N+Dagp3z15' },
  ],
  ['https://fireside.fm/s/aHx_iT3N+3W9-AW7P/iframe', 'episode', { token: 'aHx_iT3N+3W9-AW7P' }],
  ['http://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g', 'episode', { token: 'N8LaNbQY+MI2PkJ2g' }],
  [
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g%2Fx',
    'episode',
    { token: 'N8LaNbQY+MI2PkJ2g/x' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g/', 'episode', { token: 'N8LaNbQY+MI2PkJ2g' }],
]

const refusedEmbedValues: Array<string> = [
  'https://player.fireside.fm/v3/DiNRb69N',
  'https://fireside.fm/player/v2/onlyoneside',
  'https://fireside.fm/player/v3',
  'https://player.fireside.fm/embed/DiNRb69N+Dagp3z15',
  'https://player.fireside.fm/v3x/N8LaNbQY+MI2PkJ2g',
  'https://player.fireside.fm/xv3/N8LaNbQY+MI2PkJ2g',
  'https://fireside.fm/podcasts',
  'https://player.fireside.fm.evil.test/v3/N8LaNbQY+MI2PkJ2g',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.fireside.fm/v3/x%2FN8LaNbQY+MI2PkJ2g',
    'https://player.fireside.fm/v3/x%2FN8LaNbQY+MI2PkJ2g',
  ],
  [
    'https://player.fireside.fm/v2/ygwv5uru+zQL7_-bH',
    'https://player.fireside.fm/v3/ygwv5uru+zQL7_-bH',
  ],
  [
    'https://player.fireside.fm/V3/N8LaNbQY+MI2PkJ2g',
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
  ],
  [
    'https://fireside.fm/player/v2/DiNRb69N+Dagp3z15',
    'https://player.fireside.fm/v3/DiNRb69N+Dagp3z15',
  ],
  [
    'https://fireside.fm/s/aHx_iT3N+3W9-AW7P/iframe',
    'https://player.fireside.fm/v3/aHx_iT3N+3W9-AW7P',
  ],
  [
    'http://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g/',
    'https://player.fireside.fm/v3/N8LaNbQY+MI2PkJ2g',
  ],
]

describe('fireside', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(fireside, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(fireside.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(fireside, [value, expected], false)
  })

  it.todo('should refuse a token whose plus is escaped', () => {
    // `fireside.fm/player/v2/o5sVQfzy%2BKzqauAdJ` answers 404, and a check sees the decoded `+`,
    // so the table reads it and writes the escaped spelling into the main URL.
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(fireside, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(fireside, [value, expected], true)
    })
  })
})
