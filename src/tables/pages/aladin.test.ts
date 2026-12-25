import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { aladin } from './aladin.js'

const pageCases: Array<PageCase> = [
  [
    'https://blog.aladin.co.kr/alice',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/712345678/',
    'blog',
    { host: 'blog.aladin.co.kr', username: '712345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/12345678',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/subscript',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/12345678',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/12345678?communitytype=MyPaper',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/abc',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/ALICE/category/49178853',
    'category',
    { host: 'blog.aladin.co.kr', username: 'ALICE', categoryId: '49178853', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/ALICE',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'ALICE', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/12345678?communitytype=MyList',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/ALICE/category/12345678',
    'category',
    { host: 'blog.aladin.co.kr', username: 'ALICE', categoryId: '12345678', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://blog.aladin.co.kr/alice/Category/12345678?CommunityType=AllView&page=2',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.aladin.co.kr/',
  'https://blog.aladin.co.kr/ScriptResource.axd',
  'https://www.blog.aladin.co.kr/alice',
  'https://www.aladin.co.kr/alice',
  'https://example.com/alice',
]

describe('aladin', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://blog.aladin.co.kr/alice/Category/12345678'
    const page = aladin.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(aladin, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(aladin.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(aladin, [value, key, params], true)
    })
  })
})
