import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { batchgeo } from './batchgeo.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://batchgeo.com/map/e4297acbd4e173753e2d891ce303486e',
    'map',
    { mapId: 'e4297acbd4e173753e2d891ce303486e' },
  ],
  ['https://batchgeo.com/map/tesla-dealers', 'map', { mapId: 'tesla-dealers' }],
  ['https://batchgeo.com/map/tesla-dealers/extra', 'map', { mapId: 'tesla-dealers' }],
  [
    'https://batchgeo.com/map/kml/c78fa06a3fbdf2642daae48ca62bbb82',
    'map',
    { mapId: 'c78fa06a3fbdf2642daae48ca62bbb82' },
  ],
  ['https://www.batchgeo.com/map/siding-repair-omaha', 'map', { mapId: 'siding-repair-omaha' }],
  ['https://es.batchgeo.com/map/tesla-dealers', 'map', { language: 'es', mapId: 'tesla-dealers' }],
  [
    'https://jp.batchgeo.com/map/15d9b0798163491417f6e694dc16b05e',
    'map',
    { language: 'jp', mapId: '15d9b0798163491417f6e694dc16b05e' },
  ],
  [
    'https://es.batchgeo.com/map/tesla-dealers/extra',
    'map',
    { language: 'es', mapId: 'tesla-dealers' },
  ],
  [
    'https://es.batchgeo.com/map/kml/tesla-dealers',
    'map',
    { language: 'es', mapId: 'tesla-dealers' },
  ],
  [
    'https://es.batchgeo.com/map/kml/tesla-dealers/extra',
    'map',
    { language: 'es', mapId: 'tesla-dealers' },
  ],
  ['https://batchgeo.com/map/kml/tesla-dealers/extra', 'map', { mapId: 'tesla-dealers' }],
  [
    'https://www.batchgeo.com/map/siding-repair-omaha/extra',
    'map',
    { mapId: 'siding-repair-omaha' },
  ],
  ['https://www.batchgeo.com/map/kml/siding-repair-omaha', 'map', { mapId: 'siding-repair-omaha' }],
  [
    'https://www.batchgeo.com/map/kml/siding-repair-omaha/extra',
    'map',
    { mapId: 'siding-repair-omaha' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://batchgeo.com/map/tesla-dealers/', 'map', { mapId: 'tesla-dealers' }],
  ['https://batchgeo.com/MAP/tesla-dealers', 'map', { mapId: 'tesla-dealers' }],
]

const refusedEmbedValues: Array<string> = [
  'https://batchgeo.com/',
  'https://batchgeo.com/map/',
  'https://batchgeo.com/features/',
  'https://batchgeo.com/x/map/tesla-dealers',
  'https://support.batchgeo.com/map/tesla-dealers',
  'https://static.batchgeo.com/map/json/c78fa06a3fbdf2642daae48ca62bbb82/1357687276',
  'https://a.es.batchgeo.com/map/tesla-dealers',
  'https://evil.test/map/tesla-dealers',
  'https://batchgeo.com.evil.test/map/tesla-dealers',
  'https://notbatchgeo.com/map/tesla-dealers',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://batchgeo.com/map/tesla-dealers?utm_source=feed',
    'https://batchgeo.com/map/tesla-dealers',
  ],
  [
    'https://www.batchgeo.com/map/kml/siding-repair-omaha',
    'https://batchgeo.com/map/siding-repair-omaha',
  ],
  [
    'http://batchgeo.com/map/e4297acbd4e173753e2d891ce303486e',
    'https://batchgeo.com/map/e4297acbd4e173753e2d891ce303486e',
  ],
  [
    'https://www.batchgeo.com/map/siding-repair-omaha',
    'https://batchgeo.com/map/siding-repair-omaha',
  ],
  [
    'http://jp.batchgeo.com/map/15d9b0798163491417f6e694dc16b05e',
    'https://jp.batchgeo.com/map/15d9b0798163491417f6e694dc16b05e',
  ],
  [
    'https://batchgeo.com/map/kml/c78fa06a3fbdf2642daae48ca62bbb82',
    'https://batchgeo.com/map/c78fa06a3fbdf2642daae48ca62bbb82',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['http://www.batchgeo.com/map/tesla-dealers', 'https://batchgeo.com/map/tesla-dealers'],
  ['https://es.batchgeo.com/map/tesla-dealers', 'https://es.batchgeo.com/map/tesla-dealers'],
]

describe('batchgeo', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(batchgeo, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(batchgeo.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(batchgeo, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(batchgeo.getPageUrl(value)).toBe(expected)
  })

  it('should build the map of a language host on that host', () => {
    const value = {
      language: 'es',
      mapId: 'tesla-dealers',
    }
    const expected = 'https://es.batchgeo.com/map/tesla-dealers'

    expect(batchgeo.buildUrl('map', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(batchgeo, [value, key, params], true)
    })
  })
})
