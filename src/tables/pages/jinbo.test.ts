import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { jinbo } from './jinbo.js'

const pageCases: Array<PageCase> = [
  [
    'https://blog.jinbo.net/alice',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/123',
    'post',
    { host: 'blog.jinbo.net', username: 'alice', postId: '123', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/AliceBlog',
    'blog',
    { host: 'blog.jinbo.net', username: 'AliceBlog', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/9',
    'category',
    { host: 'blog.jinbo.net', username: 'alice', categoryId: '9', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/여행 일기',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: '여행 일기', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/12345',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: '12345', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/%EC%9B%B9',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'http://blog.jinbo.net/alice',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'http' },
  ],
  [
    'http://blog.jinbo.net/alice/123',
    'post',
    { host: 'blog.jinbo.net', username: 'alice', postId: '123', scheme: 'http' },
  ],
  [
    'https://blog.jinbo.net/aliceblog',
    'blog',
    { host: 'blog.jinbo.net', username: 'aliceblog', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/%EC%97%AC%ED%96%89',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: '여행', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/nosuchtag',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: 'nosuchtag', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/999',
    'category',
    { host: 'blog.jinbo.net', username: 'alice', categoryId: '999', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://blog.jinbo.net/alice/Category/9',
    'category',
    { host: 'blog.jinbo.net', username: 'alice', categoryId: '9', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.jinbo.net/',
  'https://blog.jinbo.net/favicon.ico',
  'https://www.blog.jinbo.net/alice',
  'https://www.jinbo.net/alice',
  'https://example.com/alice',
]

describe('jinbo', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(jinbo, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(jinbo.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://blog.jinbo.net/alice/Category/9'
    const page = jinbo.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(jinbo, [value, key, params], true)
    })
  })
})
