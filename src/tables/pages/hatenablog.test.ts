import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { hatenablog } from './hatenablog.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.hatenablog.com/archive/category/tech',
    'category',
    { host: 'example.hatenablog.com', category: 'tech', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/archive/author/jane',
    'author',
    { host: 'example.hatenablog.com', author: 'jane', scheme: 'https' },
  ],
  [
    'https://grace.hatenablog.com/entry/category/css/collapse-list',
    'blog',
    {
      host: 'grace.hatenablog.com',
      scheme: 'https',
    },
  ],
  [
    'https://heidi.hatenablog.jp/entry/archive/category/list',
    'blog',
    {
      host: 'heidi.hatenablog.jp',
      scheme: 'https',
    },
  ],
  [
    'https://example.hatenablog.com/entry/2024/01/01',
    'blog',
    { host: 'example.hatenablog.com', scheme: 'https' },
  ],
  ['https://example.hatenablog.com', 'blog', { host: 'example.hatenablog.com', scheme: 'https' }],
  ['https://example.hatenablog.jp', 'blog', { host: 'example.hatenablog.jp', scheme: 'https' }],
  ['https://example.hateblo.jp', 'blog', { host: 'example.hateblo.jp', scheme: 'https' }],
  ['https://example.hatenadiary.com', 'blog', { host: 'example.hatenadiary.com', scheme: 'https' }],
  ['https://example.hatenadiary.jp', 'blog', { host: 'example.hatenadiary.jp', scheme: 'https' }],
  ['https://example.hatenadiary.org', 'blog', { host: 'example.hatenadiary.org', scheme: 'https' }],
  ['http://example.hatenablog.com/', 'blog', { host: 'example.hatenablog.com', scheme: 'http' }],
  [
    'https://example.hatenablog.jp/entry/2024/01/01',
    'blog',
    { host: 'example.hatenablog.jp', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/archive/category/programming',
    'category',
    { host: 'example.hatenablog.com', category: 'programming', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/archive/author/tanaka',
    'author',
    { host: 'example.hatenablog.com', author: 'tanaka', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.hatenablog.com/Archive/category/programming',
    'category',
    { host: 'example.hatenablog.com', category: 'programming', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/Archive/author/tanaka',
    'author',
    { host: 'example.hatenablog.com', author: 'tanaka', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.hatenablog.com',
  'https://hatenablog.com',
  'https://www.hatenablog.com',
  'https://hatenablog.jp',
  'https://hateblo.jp',
  'https://hatenadiary.com',
  'https://example.com',
]

describe('hatenablog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(hatenablog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hatenablog.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.hatenablog.com/Archive/category/tech'
    const page = hatenablog.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(hatenablog, [value, key, params], true)
    })
  })
})
