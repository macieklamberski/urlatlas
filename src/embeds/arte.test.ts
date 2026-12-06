import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { arte } from './arte.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://www.arte.tv/player/v7/index.html?json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv2%2Fconfig%2Fde%2F115775-001-A&lang=de',
    'program',
    {
      playerVersion: 'v7',
      extension: 'html',
      version: 'v2',
      language: 'de',
      id: '115775-001-A',
    },
  ],
  [
    'https://www.arte.tv/player/v3/index.php?json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv1%2Fconfig%2Ffr%2F025816-000-A%3Fautostart%3D0%26lifeCycle%3D1&lang=fr_FR&mute=0',
    'program',
    {
      playerVersion: 'v3',
      extension: 'php',
      version: 'v1',
      language: 'fr',
      id: '025816-000-A',
      configQuery: 'autostart=0&lifeCycle=1',
    },
  ],
  [
    'https://www.arte.tv/player/index.html?json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv2%2Fconfig%2Ffr%2F090637-075-A&lang=fr',
    'program',
    { extension: 'html', version: 'v2', language: 'fr', id: '090637-075-A' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://arte.tv/embeds/fr/095172-005-A', 'program', { language: 'fr', id: '095172-005-A' }],
  [
    'https://www.arte.tv/embeds/fr/095172-005-A/',
    'program',
    { language: 'fr', id: '095172-005-A' },
  ],
  ['https://www.arte.tv/fr/videos/124030-000-A', 'program', { language: 'fr', id: '124030-000-A' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.arte.tv/embeds/095172-005-A',
  'https://www.arte.tv/embeds/xx-yy-zz/095172-005-A',
  'https://www.arte.tv/EMBEDS/fr/095172-005-A',
  'https://www.arte.tv/player/v5/index.php?lang=fr',
  'https://api.arte.tv/api/player/v2/playlist/fr/090637-075-A',
  'https://api.arte.tv/api/guide/v2/config/fr/090637-075-A',
  'https://evil.test/embeds/fr/095172-005-A',
  'https://arte.tv.evil.test/embeds/fr/095172-005-A',
  'https://www.arte.tv/player/v5/index.php?json_url=https%3A%2F%2Fevil.test%2Fapi%2Fplayer%2Fv2%2Fconfig%2Ffr%2F090637-075-A',
  'https://www.arte.tv/player/v3/index.php?json_url=http%3A%2F%2Fconcert.arte.tv%2Ffr%2Fplayer%2F48551&lang=fr_FR',
  'https://www.arte.tv/x/player/v5/index.php?json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv2%2Fconfig%2Ffr%2F090637-075-A',
  'https://www.arte.tv/player/v5/index.php/extra?json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv2%2Fconfig%2Ffr%2F090637-075-A',
  'https://www.arte.tv/player/v5/index.php?json_url=https%3A%2F%2Fapi.arte.tv%2Fweb%2Fplayer%2Fv2%2Fconfig%2Ffr%2F090637-075-A',
  'https://www.arte.tv/player/v5/index.php?json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv2%2Fplaylist%2Ffr%2F090637-075-A',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://www.arte.tv/player/v5/index.php?lang=es_ES&json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv2%2Fconfig%2Fes%2F051485-024-A&autostart=false&mute=0',
    'https://www.arte.tv/embeds/es/051485-024-A',
  ],
  [
    'https://www.arte.tv/player/v3/index.php?json_url=https%3A%2F%2Fapi.arte.tv%2Fapi%2Fplayer%2Fv1%2Fconfig%2Ffr%2F025816-000-A%3Fautostart%3D0%26lifeCycle%3D1&lang=fr_FR&mute=0',
    'https://www.arte.tv/embeds/fr/025816-000-A',
  ],
  [
    'https://www.arte.tv/player/index.php?json_url=https://api.arte.tv/api/player/v2/config/de/115775-001-A&lang=de',
    'https://www.arte.tv/embeds/de/115775-001-A',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://arte.tv/embeds/es/051485-024-A/', 'https://www.arte.tv/embeds/es/051485-024-A'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.arte.tv/embeds/ro/057471-000-A', 'https://www.arte.tv/ro/videos/057471-000-A/'],
]

describe('arte', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(arte, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(arte.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(arte, [value, expected], false)
  })

  it('should build the embed of a program in a language', () => {
    const value = {
      language: 'de',
      id: '124030-000-A',
    }
    const expected = 'https://www.arte.tv/embeds/de/124030-000-A'

    expect(arte.buildUrl('program', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(arte.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(arte, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(arte, [value, expected], true)
    })
  })
})
