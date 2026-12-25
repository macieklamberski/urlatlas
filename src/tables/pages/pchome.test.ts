import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pchome } from './pchome.js'

const pageCases: Array<PageCase> = [
  [
    'https://mypaper.pchome.com.tw/alice',
    'paper',
    { host: 'mypaper.pchome.com.tw', username: 'alice', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/post/1312381664',
    'paper',
    {
      host: 'mypaper.pchome.com.tw',
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://mypaper.m.pchome.com.tw/alice',
    'paper',
    { host: 'mypaper.m.pchome.com.tw', username: 'alice', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/category/14',
    'category',
    { host: 'mypaper.pchome.com.tw', username: 'alice', category: '14', scheme: 'https' },
  ],
  [
    'https://mypaper.m.pchome.com.tw/alice/category/14',
    'category',
    { host: 'mypaper.m.pchome.com.tw', username: 'alice', category: '14', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/Alice_01',
    'paper',
    { host: 'mypaper.pchome.com.tw', username: 'Alice_01', scheme: 'https' },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/category/new',
    'paper',
    {
      host: 'mypaper.pchome.com.tw',
      username: 'alice',
      scheme: 'https',
    },
  ],
  [
    'https://mypaper.pchome.com.tw/alice/category',
    'paper',
    { host: 'mypaper.pchome.com.tw', username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://mypaper.pchome.com.tw/',
  'https://mypaper.pchome.com.tw/oops.htm',
  'https://www.pchome.com.tw/alice',
  'https://example.com/alice',
]

describe('pchome', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://mypaper.pchome.com.tw/alice/Category/14'
    const expected = 'category'
    const page = pchome.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(pchome, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(pchome.readUrl(value)).toBeUndefined()
  })
})
