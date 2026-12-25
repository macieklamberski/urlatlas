import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { exblog } from './exblog.js'

const pageCases: Array<PageCase> = [
  ['https://example.exblog.jp', 'blog', { blog: 'example', domain: 'exblog.jp', scheme: 'https' }],
  [
    'https://example.exblog.jp/30123456/',
    'blog',
    { blog: 'example', domain: 'exblog.jp', scheme: 'https' },
  ],
  [
    'https://example.exblog.jp/i2',
    'category',
    { blog: 'example', domain: 'exblog.jp', category: '2', scheme: 'https' },
  ],
  [
    'https://example.exblog.jp/i2/',
    'category',
    { blog: 'example', domain: 'exblog.jp', category: '2', scheme: 'https' },
  ],
  [
    'https://example.exblog.jp/i2x/',
    'blog',
    { blog: 'example', domain: 'exblog.jp', scheme: 'https' },
  ],
  ['http://example.exblog.jp/', 'blog', { blog: 'example', domain: 'exblog.jp', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.exblog.jp/I2',
    'category',
    { blog: 'example', domain: 'exblog.jp', category: '2', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.exblog.jp/',
  'https://exblog.jp/',
  'https://blog.example.exblog.jp/',
  'https://example.com/',
]

describe('exblog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(exblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(exblog.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.exblog.jp/I2'
    const page = exblog.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(exblog, [value, key, params], true)
    })
  })
})
