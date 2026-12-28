import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { naverBlog } from './naverBlog.js'

const pageCases: Array<PageCase> = [
  [
    'https://blog.naver.com/prologue',
    'blog',
    { host: 'blog.naver.com', blogId: 'prologue', scheme: 'https' },
  ],
  ['https://m.blog.naver.com/prologue', 'mobile-blog', { blogId: 'prologue' }],
  ['http://m.blog.naver.com/prologue', 'mobile-blog', { blogId: 'prologue' }],
  [
    'https://m.blog.naver.com/prologue/223000000000',
    'post',
    { host: 'm.blog.naver.com', blogId: 'prologue', logNo: '223000000000', scheme: 'https' },
  ],
  [
    'https://blog.naver.com/PostView.naver?blogId=prologue&logNo=223000000000',
    'post',
    {
      host: 'blog.naver.com',
      script: 'PostView.naver',
      blogId: 'prologue',
      logNo: '223000000000',
      scheme: 'https',
    },
  ],
  [
    'https://m.blog.naver.com/PostView.naver?blogId=prologue&logNo=223000000000',
    'post',
    {
      host: 'm.blog.naver.com',
      script: 'PostView.naver',
      blogId: 'prologue',
      logNo: '223000000000',
      scheme: 'https',
    },
  ],
  [
    'https://blog.naver.com/prologue/223000000000',
    'post',
    { host: 'blog.naver.com', blogId: 'prologue', logNo: '223000000000', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://m.blog.naver.com/prologue/', 'mobile-blog', { blogId: 'prologue' }],
  [
    'https://blog.naver.com/prologue/',
    'blog',
    { host: 'blog.naver.com', blogId: 'prologue', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.naver.com/BlogList.naver',
  'https://blog.naver.com/',
  'https://blog.naver.com',
  'https://naver.com/prologue',
  'https://example.com/prologue',
  'https://naver.com',
]

const postQueries: Array<string> = ['logNo=1', 'page=1']

describe('naverBlog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(naverBlog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(naverBlog.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://blog.naver.com/PostView.naver?BlogId=prologue&logNo=223000000000'
    const page = naverBlog.readUrl(value)

    expect(page?.key).toBe('post')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(naverBlog, [value, key, params], true)
    })
  })

  it('should build the mobile page of a blog', () => {
    const value = { blogId: 'prologue' }
    const expected = 'https://m.blog.naver.com/prologue'

    expect(naverBlog.buildUrl('mobile-blog', value)).toBe(expected)
  })

  it('should build the desktop page of a blog on its host', () => {
    const value = {
      scheme: 'https',
      host: 'blog.naver.com',
      blogId: 'prologue',
    }
    const expected = 'https://blog.naver.com/prologue'

    expect(naverBlog.buildUrl('blog', value)).toBe(expected)
  })

  it.each(postQueries)('should read a long run of dots with %s without slowing down', (query) => {
    const value = `https://m.blog.naver.com/${'.'.repeat(200_000)}%0A!?blogId=prologue&${query}`
    const page = naverBlog.readUrl(value)

    expect(page?.key).toBe('post')
  })
})
