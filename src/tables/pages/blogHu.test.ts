import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { blogHu } from './blogHu.js'

const pageCases: Array<PageCase> = [
  ['https://bob.blog.hu/', 'blog', { blog: 'bob', domain: 'blog.hu', scheme: 'https' }],
  [
    'https://carol.blog.hu/2026/09/30/blog_vs_imdb',
    'blog',
    {
      blog: 'carol',
      domain: 'blog.hu',
      year: '2026',
      month: '09',
      day: '30',
      slug: 'blog_vs_imdb',
      scheme: 'https',
    },
  ],
  [
    'https://example.blog.hu/tags/example%20tag',
    'blog',
    { blog: 'example', domain: 'blog.hu', tag: 'example tag', scheme: 'https' },
  ],
  ['https://blog.hu/user/654321', 'user', { userId: '654321' }],
  [
    'https://example.blog.hu/2013/06/30/example_post',
    'blog',
    {
      blog: 'example',
      domain: 'blog.hu',
      year: '2013',
      month: '06',
      day: '30',
      slug: 'example_post',
      scheme: 'https',
    },
  ],
  [
    'http://example.blog.hu/tags/example%20tag',
    'blog',
    { blog: 'example', domain: 'blog.hu', tag: 'example tag', scheme: 'http' },
  ],
  ['http://bob.blog.hu/', 'blog', { blog: 'bob', domain: 'blog.hu', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.blog.hu/User/654321/', 'user', { userId: '654321' }],
  ['http://www.blog.hu/user/654321', 'user', { userId: '654321' }],
  [
    'https://carol.blog.hu/2026/09/30/blog_vs_imdb/',
    'blog',
    {
      blog: 'carol',
      domain: 'blog.hu',
      year: '2026',
      month: '09',
      day: '30',
      slug: 'blog_vs_imdb',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.hu/user/alice',
  'https://blog.hu/',
  'https://www.blog.hu/',
  'https://a.bob.blog.hu/',
  'https://example.com/user/654321',
  'https://example.com/',
]

describe('blogHu', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(blogHu, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(blogHu.readUrl(value)).toBeUndefined()
  })

  it('should drop the reader token from the main URL of a page', () => {
    const value = 'https://blog.hu/user/12345?token=abc123'
    const expected = 'https://blog.hu/user/12345'

    expect(blogHu.getMainUrl(value)).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.blog.hu/Tags/example%20tag'
    const page = blogHu.readUrl(value)

    expect(page?.key).toBe('blog')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(blogHu, [value, key, params], true)
    })
  })
})
