import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { arte } from './arte.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.arte.tv/embeds/fr/095172-005-A', 'program', { language: 'fr', id: '095172-005-A' }],
  ['https://www.arte.tv/embeds/ro/057471-000-A', 'program', { language: 'ro', id: '057471-000-A' }],
  [
    'https://www.arte.tv/fr/videos/124030-000-A/charlemagne-de-l-empereur-au-mythe-planetaire/',
    'program',
    {
      language: 'fr',
      id: '124030-000-A',
      slug: 'charlemagne-de-l-empereur-au-mythe-planetaire',
    },
  ],
  [
    'https://www.arte.tv/guide/fr/124030-000-A/charlemagne',
    'program',
    { language: 'fr', id: '124030-000-A', slug: 'charlemagne' },
  ],
  [
    'https://api.arte.tv/api/player/v2/config/de/115775-001-A',
    'program',
    { version: 'v2', language: 'de', id: '115775-001-A' },
  ],
  [
    'https://api.arte.tv/api/player/v1/config/fr/025816-000-A?autostart=0&lifeCycle=1',
    'program',
    { version: 'v1', language: 'fr', id: '025816-000-A' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://arte.tv/embeds/fr/095172-005-A', 'program', { language: 'fr', id: '095172-005-A' }],
  [
    'https://www.arte.tv/embeds/fr/095172-005-A/',
    'program',
    { language: 'fr', id: '095172-005-A' },
  ],
  ['https://www.arte.tv/fr/videos/124030-000-A', 'program', { language: 'fr', id: '124030-000-A' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.arte.tv/embeds/095172-005-A',
  'https://www.arte.tv/embeds/xx-yy-zz/095172-005-A',
  'https://www.arte.tv/EMBEDS/fr/095172-005-A',
  'https://www.arte.tv/player/v5/index.php?lang=fr',
  'https://api.arte.tv/api/player/v2/playlist/fr/090637-075-A',
  'https://api.arte.tv/api/guide/v2/config/fr/090637-075-A',
  'https://evil.test/embeds/fr/095172-005-A',
  'https://arte.tv.evil.test/embeds/fr/095172-005-A',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.arte.tv/embeds/fr/095172-005-A?autoplay=true&mute=0',
    'https://www.arte.tv/embeds/fr/095172-005-A',
  ],
  [
    'https://www.arte.tv/fr/videos/124030-000-A/charlemagne-de-l-empereur-au-mythe-planetaire/',
    'https://www.arte.tv/embeds/fr/124030-000-A',
  ],
  [
    'https://www.arte.tv/guide/fr/124030-000-A/charlemagne',
    'https://www.arte.tv/embeds/fr/124030-000-A',
  ],
  [
    'https://api.arte.tv/api/player/v1/config/fr/025816-000-A?autostart=0&lifeCycle=1',
    'https://www.arte.tv/embeds/fr/025816-000-A',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://arte.tv/embeds/es/051485-024-A/', 'https://www.arte.tv/embeds/es/051485-024-A'],
]

describe('arte', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(arte, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(arte.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(arte, [value, expected], false)
  })

  it('should build the player of a program in a language', () => {
    const value = {
      language: 'de',
      id: '124030-000-A',
    }
    const expected = 'https://www.arte.tv/embeds/de/124030-000-A'

    expect(arte.buildUrl('program', value)).toBe(expected)
  })

  it.todo('should read the program a retired player names in its config URL', () => {
    // `/player/v5/index.php?json_url=…` carries the config URL in a query value, which no row can
    // split into the language and the id. The config URL itself reads as the program.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(arte, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(arte, [value, expected], true)
    })
  })
})
