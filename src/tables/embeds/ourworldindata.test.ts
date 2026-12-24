import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { ourworldindata } from './ourworldindata.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://ourworldindata.org/grapher/fertilizer-use-per-hectare-of-cropland?tab=map',
    'chart',
    { slug: 'fertilizer-use-per-hectare-of-cropland', query: { tab: 'map' } },
  ],
  ['https://ourworldindata.org/grapher/CO2-by-source', 'chart', { slug: 'CO2-by-source' }],
  [
    'https://ourworldindata.org/explorers/coronavirus-data-explorer',
    'explorer',
    { slug: 'coronavirus-data-explorer' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://ourworldindata.org/GRAPHER/life-expectancy', 'chart', { slug: 'life-expectancy' }],
  ['https://ourworldindata.org/grapher/life-expectancy/', 'chart', { slug: 'life-expectancy' }],
  ['https://www.ourworldindata.org/grapher/life-expectancy', 'chart', { slug: 'life-expectancy' }],
]

const refusedEmbedValues: Array<string> = [
  'https://ourworldindata.org/grapher/co2-by-source.png',
  'https://ourworldindata.org/grapher/co2-by-source/extra',
  'https://ourworldindata.org/x/grapher/co2-by-source',
  'https://ourworldindata.org/charts/co2-by-source',
  'https://ourworldindata.org/wp-content/uploads/nvd3/chart/chart.html',
  'https://evil.test/grapher/co2-by-source',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://ourworldindata.org/grapher/share-in-poverty-relative-to-different-poverty-thresholds?time=earliest..2017&country=~OWID_WRL',
    'https://ourworldindata.org/grapher/share-in-poverty-relative-to-different-poverty-thresholds?time=earliest..2017&country=~OWID_WRL',
  ],
  [
    'https://ourworldindata.org/grapher/religious-composition?tab=map&religion=muslims&indicator=share',
    'https://ourworldindata.org/grapher/religious-composition?tab=map&religion=muslims&indicator=share',
  ],
  [
    'https://ourworldindata.org/explorers/coronavirus-data-explorer?Metric=Vaccinations&Interval=Cumulative&hideControls=true',
    'https://ourworldindata.org/explorers/coronavirus-data-explorer?Metric=Vaccinations&Interval=Cumulative&hideControls=true',
  ],
  [
    'http://ourworldindata.org/grapher/life-expectancy#about',
    'https://ourworldindata.org/grapher/life-expectancy',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://ourworldindata.org/GRAPHER/life-expectancy',
    'https://ourworldindata.org/grapher/life-expectancy',
  ],
  [
    'https://www.ourworldindata.org/grapher/life-expectancy/?tab=chart',
    'https://ourworldindata.org/grapher/life-expectancy?tab=chart',
  ],
]

describe('ourworldindata', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(ourworldindata, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(ourworldindata.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ourworldindata, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(ourworldindata, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ourworldindata, [value, expected], true)
    })
  })
})
