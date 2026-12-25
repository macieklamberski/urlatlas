import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { packagist } from './packagist.js'

const pageCases: Array<PageCase> = [
  ['https://packagist.org/packages/acme/logger', 'package', { vendor: 'acme', name: 'logger' }],
  ['https://packagist.org/packages/acme', 'vendor', { vendor: 'acme' }],
  ['https://packagist.org/extensions', 'extensions', {}],
  ['https://packagist.org/', 'home', {}],
  [
    'https://packagist.org/packages/acme/logger/stats',
    'package',
    { vendor: 'acme', name: 'logger' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://packagist.org/packages/acme/', 'vendor', { vendor: 'acme' }],
]

const refusedPageValues: Array<string> = [
  'https://packagist.org/packages/list.json',
  'https://packagist.org/packages/monolog/monolog.json',
  'https://example.com/packages/acme/logger',
  'https://example.com/',
]

describe('packagist', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(packagist, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(packagist.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://packagist.org/Packages/acme/logger'
    const page = packagist.readUrl(value)

    expect(page?.key).toBe('package')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(packagist, [value, key, params], true)
    })
  })
})
