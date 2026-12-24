import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ourworldindata } from './ourworldindata.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://ourworldindata.org/grapher/co2-by-source.png',
    'chart',
    { scheme: 'https', slug: 'co2-by-source' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://ourworldindata.org/explorers/coronavirus-data-explorer',
]

describe('ourworldindata', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(ourworldindata, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(ourworldindata.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a chart', () => {
    const values = { slug: 'co2-by-source' }
    const expected = 'https://ourworldindata.org/grapher/co2-by-source.png'

    expect(ourworldindata.buildUrl('chart', values)).toBe(expected)
  })

  it('should build the thumbnail of a chart with its query', () => {
    const values = {
      slug: 'fertilizer-use-per-hectare-of-cropland',
      query: { tab: 'map' },
    }
    const expected =
      'https://ourworldindata.org/grapher/fertilizer-use-per-hectare-of-cropland.png?tab=map'

    expect(ourworldindata.buildUrl('chart', values)).toBe(expected)
  })
})
