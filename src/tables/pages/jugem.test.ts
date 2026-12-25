import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { jugem } from './jugem.js'

const pageCases: Array<PageCase> = [
  ['https://myblog.jugem.jp/', 'blog', { blog: 'myblog', domain: 'jugem.jp', scheme: 'https' }],
  ['https://myblog.jugem.cc/', 'blog', { blog: 'myblog', domain: 'jugem.cc', scheme: 'https' }],
  ['http://jugem.jp/theme/c12/3456/', 'theme', { category: 'c12', theme: '3456' }],
  ['https://alice.jugem.jp', 'blog', { blog: 'alice', domain: 'jugem.jp', scheme: 'https' }],
  [
    'https://alice.jugem.jp/?eid=123',
    'blog',
    { postId: '123', blog: 'alice', domain: 'jugem.jp', scheme: 'https' },
  ],
  ['https://alice.jugem.cc', 'blog', { blog: 'alice', domain: 'jugem.cc', scheme: 'https' }],
  [
    'https://alice.jugem.jp/?cid=3',
    'blog',
    { categoryId: '3', blog: 'alice', domain: 'jugem.jp', scheme: 'https' },
  ],
  ['https://jugem.jp/theme/c12/3456/', 'theme', { category: 'c12', theme: '3456' }],
  ['https://jugem.jp/', 'portal', { scheme: 'https' }],
  ['http://jugem.jp/theme/12/3456/', 'portal', { scheme: 'http' }],
  ['https://jugem.jp', 'portal', { scheme: 'https' }],
  [
    'https://alice.jugem.jp/index.rdf',
    'blog',
    { blog: 'alice', domain: 'jugem.jp', scheme: 'https' },
  ],
  ['https://imaging.jugem.jp/portal/img/favicon.ico', 'asset', { scheme: 'https' }],
  ['http://imaging.jugem.jp/template/js/cookie.js', 'asset', { scheme: 'http' }],
  [
    'https://alice.jugem.cc/template/js/cookie.js',
    'asset',
    { scheme: 'https', host: 'alice.jugem.cc' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.jugem.jp/', 'portal', { scheme: 'https' }],
  ['https://www.jugem.jp', 'portal', { scheme: 'https' }],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com', 'blog', { scheme: 'https', host: 'example.com' }],
  ['http://blog.example.com/', 'blog', { scheme: 'http', host: 'blog.example.com' }],
  [
    'http://blog.example.com/?eid=1029',
    'blog',
    { postId: '1029', scheme: 'http', host: 'blog.example.com' },
  ],
  ['https://example.com/favicon.ico', 'blog', { scheme: 'https', host: 'example.com' }],
  [
    'https://blog.example.com/template/js/cookie.js',
    'asset',
    { scheme: 'https', host: 'blog.example.com' },
  ],
  [
    'https://blog.example.com/template/js/other.js',
    'blog',
    { scheme: 'https', host: 'blog.example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'http://blog.example.com/',
  'https://blog.alice.jugem.jp',
  'https://example.com',
  'http://blog.example.com/?eid=1029',
]

describe('jugem', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(jugem, [value, key, params], false)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectSchemeRead(jugem, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(jugem.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(jugem, [value, key, params], true)
    })
  })
})
