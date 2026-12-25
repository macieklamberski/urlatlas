import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { cppblog } from './cppblog.js'

const pageCases: Array<PageCase> = [
  ['http://www.cppblog.com/alice/', 'blog', { username: 'alice' }],
  ['http://www.cppblog.com/alice/archive/2013/06/13/34178.html', 'blog', { username: 'alice' }],
  ['http://www.cppblog.com/AliceCode/', 'blog', { username: 'AliceCode' }],
  [
    'http://www.cppblog.com/alice/category/5356.html',
    'category',
    { username: 'alice', categoryId: '5356' },
  ],
  [
    'http://www.cppblog.com/alice/favorite/1914.html',
    'favorite',
    { username: 'alice', favoriteId: '1914' },
  ],
  ['http://www.cppblog.com/alice/archive/2013/06.html', 'blog', { username: 'alice' }],
  [
    'http://www.cppblog.com/alicecode/category/5356.html',
    'category',
    { username: 'alicecode', categoryId: '5356' },
  ],
  ['http://www.cppblog.com/aliasname/', 'blog', { username: 'aliasname' }],
  ['http://www.cppblog.com/alice', 'blog', { username: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['http://cppblog.com/alice/', 'blog', { username: 'alice' }],
  [
    'http://www.cppblog.com/alice/Category/5356.html',
    'category',
    { username: 'alice', categoryId: '5356' },
  ],
  ['https://cppblog.com/alice/', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'http://www.cppblog.com/login.aspx?ReturnURL=',
  'http://www.cppblog.com/',
  'http://m.cppblog.com/alice/',
  'https://example.com/alice/',
  'https://example.com/',
]

describe('cppblog', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'http://www.cppblog.com/alice/Category/5356.html'
    const page = cppblog.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(cppblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(cppblog.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(cppblog, [value, key, params], true)
    })
  })
})
