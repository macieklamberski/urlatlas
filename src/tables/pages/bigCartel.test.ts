import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bigCartel } from './bigCartel.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice.bigcartel.com/',
    'store',
    { store: 'alice', domain: 'bigcartel.com', scheme: 'https' },
  ],
  [
    'https://alice.bigcartel.com/product/a-print',
    'store',
    { store: 'alice', domain: 'bigcartel.com', scheme: 'https' },
  ],
  [
    'http://alice.bigcartel.com/',
    'store',
    { store: 'alice', domain: 'bigcartel.com', scheme: 'http' },
  ],
  ['https://bigcartel.com/', 'platform', { host: 'bigcartel.com', scheme: 'https' }],
  ['https://www.bigcartel.com/', 'platform', { host: 'www.bigcartel.com', scheme: 'https' }],
  [
    'https://foo.alice.bigcartel.com/',
    'platform',
    { host: 'foo.alice.bigcartel.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = ['https://shop.example.com/category/prints']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://shop.example.com/theme_stylesheets/217471873/1704246899/theme.css',
    'asset',
    { theme: '217471873', version: '1704246899', scheme: 'https', host: 'shop.example.com' },
  ],
  [
    'https://shop.example.com/theme_stylesheets/theme/1704246899/theme.css',
    'platform',
    { scheme: 'https', host: 'shop.example.com' },
  ],
  [
    'https://shop.example.com/theme_stylesheets/217471873/1704246899/custom.css',
    'platform',
    { scheme: 'https', host: 'shop.example.com' },
  ],
]

describe('bigCartel', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bigCartel, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bigCartel.readUrl(value)).toBeUndefined()
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(bigCartel, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://shop.example.com/Theme_stylesheets/217471873/1704246899/theme.css'
    const options = { isAnyHost: true }
    const page = bigCartel.readUrl(value, options)

    expect(page?.key).toBe('asset')
    expect(page?.isLenientMatch).toBe(true)
  })
})
