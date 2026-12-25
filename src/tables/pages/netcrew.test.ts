import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { netcrew } from './netcrew.js'

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.html', 'home', { scheme: 'https', host: 'example.com' }],
  ['http://example.com/', 'home', { scheme: 'http', host: 'example.com' }],
  [
    'https://example.com/ssi/js/search-trend.js?v=2',
    'script',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/ssi/css/common.css',
    'stylesheet',
    { scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://example.com/INDEX.HTML', 'home', { scheme: 'https', host: 'example.com' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/soshiki/12/',
  'https://example.com/site/news/1234.html',
  'https://example.com/ssi/js/search.js',
  'https://example.com/theme/ssi/css/common.css',
]

describe('netcrew', () => {
  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(netcrew, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(netcrew.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Index.html'
    const options = { isAnyHost: true }
    const page = netcrew.readUrl(value, options)

    expect(page?.key).toBe('home')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(netcrew, [value, key, params], true, { base: [] })
      },
    )
  })
})
