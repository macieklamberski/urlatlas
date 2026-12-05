import { describe, expect, it } from 'bun:test'
import { postype } from './postype.js'

describe('postype', () => {
  it('should read the empty thumbnail as a placeholder', () => {
    const value =
      'https://d33pksfia2a94m.cloudfront.net/assets/img/empty/empty_thumbnail_seo.png?w=1000&h=500&q=65'
    const expected = 'placeholder'
    const key = postype.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should write a cover crop as the square avatar', () => {
    const value =
      'https://d3mcojo3jv0dbr.cloudfront.net/2026/02/16/10/42/1a2ffc17168638878779956409.jpg?w=1000&h=500&q=65'
    const expected =
      'https://d3mcojo3jv0dbr.cloudfront.net/2026/02/16/10/42/1a2ffc17168638878779956409.jpg?w=200&h=200'

    expect(postype.getMainFaviconUrl(value)).toBe(expected)
  })
})
