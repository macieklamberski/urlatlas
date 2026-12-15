import { describe, expect, it } from 'bun:test'
import type { ImageCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { tradingeconomics } from './tradingeconomics.js'

const imageCases: Array<ImageCase> = [
  [
    'https://tradingeconomics.com/charts/embed.png?s=usareninf&d1=2019-06-01&d2=2024-06-01&type=spline&h=300&w=600',
    'chart',
    { symbol: 'usareninf', d1: '2019-06-01', d2: '2024-06-01', type: 'spline', h: '300', w: '600' },
  ],
]

const refusedImageValues: Array<string> = [
  'https://tradingeconomics.com/charts/embed.png?h=300&w=600',
  'https://tradingeconomics.com/embed/?s=dxy',
]

describe('tradingeconomics', () => {
  it.each(imageCases)('should read %s as the %s image', (value, key, params) => {
    expectRead(tradingeconomics, [value, key, params], false)
  })

  it.each(refusedImageValues)('should return undefined for %s', (value) => {
    expect(tradingeconomics.readUrl(value)).toBeUndefined()
  })

  it('should build the chart of a frame with a second series', () => {
    const values = {
      symbol: 'dxy',
      type: 'area',
      url2: '/united-states/terms-of-trade',
    }
    const expected =
      'https://tradingeconomics.com/charts/embed.png?s=dxy&type=area&url2=/united-states/terms-of-trade'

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
    const expected = 'https://tradingeconomics.com/charts/embed.png?s=dxy&forecast=2&h=300&w=600'

    expect(tradingeconomics.buildUrl('chart', values)).toBe(expected)
  })
})
