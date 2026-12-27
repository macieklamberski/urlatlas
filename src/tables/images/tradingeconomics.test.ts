import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, ImageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tradingeconomics } from './tradingeconomics.js'

const imageCases: Array<ImageCase> = [
  [
    'https://tradingeconomics.com/charts/embed.png?s=usareninf&d1=2019-06-01&d2=2024-06-01&type=spline&h=300&w=600',
    'chart',
    {
      scheme: 'https',
      host: 'tradingeconomics.com',
      symbol: 'usareninf',
      d1: '2019-06-01',
      d2: '2024-06-01',
      type: 'spline',
      h: '300',
      w: '600',
    },
  ],
  [
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=dxy&type=area&title=false&url2=/united-states/terms-of-trade',
    'chart',
    {
      symbol: 'dxy',
      type: 'area',
      title: 'false',
      url2: '/united-states/terms-of-trade',
    },
  ],
  [
    'https://it.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'chart',
    {
      scheme: 'https',
      host: 'it.tradingeconomics.com',
      slug: 'armenia-external-debt',
      symbol: 'armeniaextdeb',
      d1: '19960101',
      d2: '20151231',
    },
  ],
]

const imageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://tradingeconomics.com/charts/embed.png?s=usareninf&d1=2019-06-01&d2=2024-06-01&type=spline&h=300&w=600',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=usareninf&d1=2019-06-01&d2=2024-06-01&type=spline&h=300&w=600',
  ],
  [
    'https://ar.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://de.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://es.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://fr.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://id.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://jp.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://ko.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://pl.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://pt.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://ru.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://tr.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://zh.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'http://cdn.tradingeconomics.com/charts/germany-labour-costs.png?s=germanylabcos&v=201509080931h&d1=20050101&d2=20151231&url2=/euro-area/labour-costs',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=germanylabcos&d1=20050101&d2=20151231&url2=/euro-area/labour-costs',
  ],
  [
    'https://it.tradingeconomics.com/charts/armenia-external-debt.png?s=armeniaextdeb&d1=19960101&d2=20151231',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=armeniaextdeb&d1=19960101&d2=20151231',
  ],
  [
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=dxy&type=area&title=false&url2=/united-states/terms-of-trade',
    'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=dxy&type=area&url2=/united-states/terms-of-trade&title=false',
  ],
]

const refusedImageValues: Array<string> = [
  'https://tradingeconomics.com/charts/embed.png?h=300&w=600',
  'https://tradingeconomics.com/embed/?s=dxy',
  'https://example.com/charts/embed.png?s=dxy',
]

describe('tradingeconomics', () => {
  it.each(imageCases)('should read %s as the %s image', (value, key, params) => {
    expectRead(tradingeconomics, [value, key, params], false)
  })

  it.each(refusedImageValues)('should return undefined for %s', (value) => {
    expect(tradingeconomics.readUrl(value)).toBeUndefined()
  })

  it.each(imageMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tradingeconomics, [value, expected], false)
  })

  it('should build the chart of a frame with a second series', () => {
    const values = {
      symbol: 'dxy',
      type: 'area',
      url2: '/united-states/terms-of-trade',
    }
    const expected =
      'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=dxy&type=area&url2=/united-states/terms-of-trade'

    expect(tradingeconomics.buildUrl('chart', values)).toBe(expected)
  })

  it('should build the chart of a frame without its page', () => {
    const values = {
      symbol: 'dxy',
      forecast: '2',
      h: '300',
      w: '600',
      ref: '/united-states/currency',
    }
    const expected =
      'https://d3fy651gv2fhd3.cloudfront.net/charts/embed.png?s=dxy&forecast=2&h=300&w=600'

    expect(tradingeconomics.buildUrl('chart', values)).toBe(expected)
  })
})
