import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { shopserve } from './shopserve.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/hpgen/HPB/entries/12.html',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/hpgen/HPB/theme/img/logo.gif',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/shop/hpgen/HPB/categories/3.html',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['shop'] },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.com/smp/item/12',
  'https://example.com/hpgen/other/rss.xml',
]

describe('shopserve', () => {
  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(shopserve, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedAnyHostPageValues)('should return undefined for %s on any host', (value) => {
    const options = { isAnyHost: true }

    expect(shopserve.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://example.com/Hpgen/HPB/entries/12.html'
    const options = { isAnyHost: true }
    const page = shopserve.readUrl(value, options)

    expect(page?.key).toBe('asset')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({ scheme: 'https', host: 'example.com' })
  })
})
