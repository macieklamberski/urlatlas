import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { rgbstock } from './rgbstock.js'

const pageCases: Array<PageCase> = [
  ['https://www.rgbstock.com/user/lusi', 'user', { host: 'www.rgbstock.com', user: 'lusi' }],
  ['https://www.rgbstock.com/gallery/lusi', 'user', { host: 'www.rgbstock.com', user: 'lusi' }],
  ['https://www.rgbstock.com/rss/lusi', 'user', { host: 'www.rgbstock.com', user: 'lusi' }],
  ['https://www.rgbstock.nl/user/lusi', 'user', { host: 'www.rgbstock.nl', user: 'lusi' }],
  ['https://rgbstock.com/user/lusi', 'user', { host: 'rgbstock.com', user: 'lusi' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.rgbstock.com/user/lusi/', 'user', { host: 'www.rgbstock.com', user: 'lusi' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.rgbstock.com/gallery/lusi', 'https://www.rgbstock.com/user/lusi'],
  ['https://www.rgbstock.com/rss/lusi', 'https://www.rgbstock.com/user/lusi'],
  ['https://www.rgbstock.com/rss/Lusi', 'https://www.rgbstock.com/user/lusi'],
]

describe('rgbstock', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(rgbstock, [value, key, params], false)
  })

  it('should return undefined for a photo', () => {
    const value = 'https://www.rgbstock.com/photo/mhAzfoq/Sunset'

    expect(rgbstock.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(rgbstock, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(rgbstock.getMainUrl(value)).toBe(expected)
  })
})
