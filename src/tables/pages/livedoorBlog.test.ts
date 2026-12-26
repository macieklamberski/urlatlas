import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { livedoorBlog } from './livedoorBlog.js'

const pageCases: Array<PageCase> = [
  ['https://example.blog.jp/', 'blog', { blog: 'example', domain: 'blog.jp', scheme: 'https' }],
  [
    'https://example.doorblog.jp/',
    'blog',
    { blog: 'example', domain: 'doorblog.jp', scheme: 'https' },
  ],
  ['https://example.ldblog.jp/', 'blog', { blog: 'example', domain: 'ldblog.jp', scheme: 'https' }],
  [
    'https://example.livedoor.biz/',
    'blog',
    { blog: 'example', domain: 'livedoor.biz', scheme: 'https' },
  ],
  [
    'https://example.livedoor.blog/',
    'blog',
    { blog: 'example', domain: 'livedoor.blog', scheme: 'https' },
  ],
  [
    'https://example.bloggeek.jp/',
    'blog',
    { blog: 'example', domain: 'bloggeek.jp', scheme: 'https' },
  ],
  ['https://example.blogto.jp/', 'blog', { blog: 'example', domain: 'blogto.jp', scheme: 'https' }],
  ['https://example.golog.jp/', 'blog', { blog: 'example', domain: 'golog.jp', scheme: 'https' }],
  [
    'https://example.officeblog.jp/',
    'blog',
    { blog: 'example', domain: 'officeblog.jp', scheme: 'https' },
  ],
  [
    'https://example.officialblog.jp/',
    'blog',
    { blog: 'example', domain: 'officialblog.jp', scheme: 'https' },
  ],
  ['https://example.weblog.to/', 'blog', { blog: 'example', domain: 'weblog.to', scheme: 'https' }],
  [
    'https://example.youblog.jp/',
    'blog',
    { blog: 'example', domain: 'youblog.jp', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/12345678.html',
    'blog',
    { blog: 'example', domain: 'blog.jp', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/cat_184845.html',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/cat_184845.xml',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/cat_184845x.html',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845x', scheme: 'https' },
  ],
  ['http://example.ldblog.jp/', 'blog', { blog: 'example', domain: 'ldblog.jp', scheme: 'http' }],
  ['http://blog.livedoor.jp/example/', 'blog', { blog: 'example' }],
  ['https://blog.livedoor.jp/example/', 'blog', { blog: 'example' }],
  ['http://blog.livedoor.jp/example/archives/12345678.html', 'blog', { blog: 'example' }],
  ['http://blog.livedoor.jp/guide/', 'blog', { blog: 'guide' }],
  [
    'http://blog.livedoor.jp/example/archives/cat_24573.html',
    'category',
    { blog: 'example', category: '24573' },
  ],
  [
    'http://blog.livedoor.jp/example/archives/cat_24573.xml',
    'category',
    { blog: 'example', category: '24573' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.blog.jp/Archives/Cat_184845.html',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845', scheme: 'https' },
  ],
  ['http://www.blog.livedoor.jp/example/', 'blog', { blog: 'example' }],
  [
    'http://www.blog.livedoor.jp/example/archives/cat_24573.html',
    'category',
    { blog: 'example', category: '24573' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.blog.jp/',
  'https://blog.jp/',
  'https://www.blog.jp/',
  'https://example.hatenablog.jp/',
  'http://blog.livedoor.jp/',
  'https://livedoor.biz/',
]

describe('livedoorBlog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(livedoorBlog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(livedoorBlog.readUrl(value)).toBeUndefined()
  })

  it('should build the category page of a tenant blog from its values', () => {
    const params = {
      scheme: 'https',
      blog: 'example',
      domain: 'blog.jp',
      category: '184845',
    }
    const expected = 'https://example.blog.jp/archives/cat_184845.html'

    expect(livedoorBlog.buildUrl('category', params)).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.blog.jp/Archives/cat_184845.html'
    const page = livedoorBlog.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(livedoorBlog, [value, key, params], true)
    })
  })
})
