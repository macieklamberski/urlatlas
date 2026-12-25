import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { rakutenBlog } from './rakutenBlog.js'

const pageCases: Array<PageCase> = [
  ['https://plaza.rakuten.co.jp/example/', 'blog', { username: 'example' }],
  ['https://plaza.rakuten.co.jp/example/diary/201107010000/', 'blog', { username: 'example' }],
  ['https://plaza.rakuten.co.jp/Example/', 'blog', { username: 'Example' }],
  ['https://plaza.rakuten.co.jp/another/', 'blog', { username: 'another' }],
  ['https://plaza.rakuten.co.jp/another/diary/', 'blog', { username: 'another' }],
]

const refusedPageValues: Array<string> = [
  'https://plaza.rakuten.co.jp/',
  'https://api.plaza.rakuten.ne.jp/example/rss/',
  'https://plaza.rakuten.co.jp/robots.txt',
  'https://example.com/example/',
  'https://example.com/another/',
  'https://example.com/',
]

describe('rakutenBlog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(rakutenBlog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(rakutenBlog.readUrl(value)).toBeUndefined()
  })
})
