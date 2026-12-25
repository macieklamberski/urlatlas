import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { royalroad } from './royalroad.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.royalroad.com/fiction/21220/mother-of-learning/chapter/301778/1-good-morning-brother',
    'fiction',
    {
      fictionId: '21220',
    },
  ],
  ['https://www.royalroad.com/fiction/21220/mother-of-learning', 'fiction', { fictionId: '21220' }],
  ['https://www.royalroad.com/fiction/21220', 'fiction', { fictionId: '21220' }],
  ['https://www.royalroad.com/syndication/21220', 'fiction', { fictionId: '21220' }],
  ['https://www.royalroad.com/fiction/syndication/21220', 'fiction', { fictionId: '21220' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://royalroad.com/fiction/21220', 'fiction', { fictionId: '21220' }],
  ['https://www.royalroad.com/Fiction/21220', 'fiction', { fictionId: '21220' }],
]

const refusedPageValues: Array<string> = [
  'https://www.royalroad.com/profile/123456',
  'https://example.com/fiction/21220',
  'https://www.royalroad.com/fictions/latest-updates',
]

describe('royalroad', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(royalroad, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(royalroad.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.royalroad.com/Fiction/21220'
    const page = royalroad.readUrl(value)

    expect(page?.key).toBe('fiction')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(royalroad, [value, key, params], true)
    })
  })
})
