import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ocnk } from './ocnk.js'

const pageCases: Array<PageCase> = [
  ['https://alice.ocnk.net/', 'shop', { shop: 'alice', domain: 'ocnk.net', scheme: 'https' }],
  [
    'https://alice.ocnk.net/product/12',
    'shop',
    { shop: 'alice', domain: 'ocnk.net', scheme: 'https' },
  ],
  ['http://alice.ocnk.net/', 'shop', { shop: 'alice', domain: 'ocnk.net', scheme: 'http' }],
  [
    'https://orange.salon.tm/news-detail/55',
    'homepage',
    { homepage: 'orange', domain: 'salon.tm', scheme: 'https' },
  ],
  [
    'https://fukudasyouten.ocnk.me/',
    'homepage',
    { homepage: 'fukudasyouten', domain: 'ocnk.me', scheme: 'https' },
  ],
  [
    'https://princessclub.style.tm/',
    'homepage',
    { homepage: 'princessclub', domain: 'style.tm', scheme: 'https' },
  ],
  ['https://www.ocnk.me/', 'platform', { host: 'www.ocnk.me', scheme: 'https' }],
  ['https://ocnk.net/', 'platform', { host: 'ocnk.net', scheme: 'https' }],
  ['https://www.ocnk.net/', 'platform', { host: 'www.ocnk.net', scheme: 'https' }],
  ['https://a.example.ocnk.net/', 'platform', { host: 'a.example.ocnk.net', scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['https://example.com/']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://www.example.com/res/touch018/js/pack/ocnk-min.js?1613362012',
    'asset',
    { template: 'touch018', scheme: 'https', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/res/layout001/js/ocnk.js',
    'asset',
    { template: 'layout001', scheme: 'https', host: 'www.example.com' },
  ],
  [
    'https://www.example.com/res/layout001/js/jquery.js',
    'platform',
    { scheme: 'https', host: 'www.example.com' },
  ],
]

describe('ocnk', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ocnk, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ocnk.readUrl(value)).toBeUndefined()
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(ocnk, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.example.com/Res/touch018/js/pack/ocnk-min.js?1613362012'
    const options = { isAnyHost: true }
    const page = ocnk.readUrl(value, options)

    expect(page?.key).toBe('asset')
    expect(page?.isLenientMatch).toBe(true)
  })
})
