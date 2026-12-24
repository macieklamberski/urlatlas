import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tradingeconomics } from './tradingeconomics.js'

const embedCases: Array<EmbedCase> = [
  ['https://tradingeconomics.com/embed/?s=dxy', 'chart', { symbol: 'dxy' }],
  [
    'https://tradingeconomics.com/embed/?s=usareninf&h=300&w=600&ref=/united-states/rent-inflation',
    'chart',
    { symbol: 'usareninf', h: '300', w: '600', ref: '/united-states/rent-inflation' },
  ],
  [
    'https://d3fy651gv2fhd3.cloudfront.net/embed/?s=grcdebt2gdp&v=202107132317V20200908&d1=19961223&h=450&w=900',
    'chart',
    {
      scheme: 'https',
      host: 'd3fy651gv2fhd3.cloudfront.net',
      symbol: 'grcdebt2gdp',
      d1: '19961223',
      h: '450',
      w: '900',
    },
  ],
  [
    'https://tradingeconomics.com/embed/?s=dxy&d1=19160101&d2=20161231&type=area&url2=/united-states/terms-of-trade',
    'chart',
    {
      symbol: 'dxy',
      d1: '19160101',
      d2: '20161231',
      type: 'area',
      url2: '/united-states/terms-of-trade',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://tradingeconomics.com/embed?s=dxy', 'chart', { symbol: 'dxy' }],
  ['https://www.tradingeconomics.com/embed/?s=dxy', 'chart', { symbol: 'dxy' }],
  [
    'https://tradingeconomics.com/embed/?s=usareninf&#038;type=spline',
    'chart',
    { symbol: 'usareninf', type: 'spline' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://tradingeconomics.com/embed/?h=300&w=600',
  'https://tradingeconomics.com/x/embed/?s=dxy',
  'https://tradingeconomics.com/embed/extra?s=dxy',
  'https://tradingeconomics.com/embed/chart.aspx?s=dxy',
  'https://evil.test/embed/?s=dxy',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://cdn.tradingeconomics.com/embed/?s=dxy&h=300&w=600',
    'https://tradingeconomics.com/embed/?s=dxy&h=300&w=600',
  ],
  [
    'https://tradingeconomics.com/embed/?s=usareninf&v=202406121234V20230410&h=300&w=600&ref=/united-states/rent-inflation&type=spline&d1=2019-06-01&d2=2024-06-01',
    'https://tradingeconomics.com/embed/?s=usareninf&d1=2019-06-01&d2=2024-06-01&type=spline&h=300&w=600&ref=/united-states/rent-inflation',
  ],
  [
    'https://d3fy651gv2fhd3.cloudfront.net/embed/?s=dxy&v=201604122040n&forecast=2',
    'https://tradingeconomics.com/embed/?s=dxy&forecast=2',
  ],
  [
    'https://cdn.tradingeconomics.com/embed/?s=dxy&v=201601191325m&d1=19160101&d2=20161231&type=area&title=false&url2=/united-states/terms-of-trade',
    'https://tradingeconomics.com/embed/?s=dxy&d1=19160101&d2=20161231&type=area&url2=/united-states/terms-of-trade&title=false',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.tradingeconomics.com/EMBED?s=dxy', 'https://tradingeconomics.com/embed/?s=dxy'],
]

describe('tradingeconomics', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(tradingeconomics, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(tradingeconomics.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tradingeconomics, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(tradingeconomics, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tradingeconomics, [value, expected], true)
    })
  })
})
