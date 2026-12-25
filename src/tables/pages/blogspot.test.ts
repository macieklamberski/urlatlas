import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { blogspot } from './blogspot.js'

const pageCases: Array<PageCase> = [
  ['https://www.blogger.com/static/v1/widgets/2975350028-widgets.js', 'asset', { scheme: 'https' }],
  ['http://www.blogger.com/static/v1/widgets/2975350028-widgets.js', 'asset', { scheme: 'http' }],
  [
    'https://example.blogspot.com',
    'blog',
    { blog: 'example', domain: 'blogspot.com', scheme: 'https' },
  ],
  [
    'https://example.blogspot.co.uk/',
    'blog',
    { blog: 'example', domain: 'blogspot.co.uk', scheme: 'https' },
  ],
  [
    'https://example.blogspot.com.br/search/label/News',
    'label',
    { blog: 'example', domain: 'blogspot.com.br', label: 'News', scheme: 'https' },
  ],
  [
    'https://example.blogspot.com/search/label/technology',
    'label',
    { blog: 'example', domain: 'blogspot.com', label: 'technology', scheme: 'https' },
  ],
  [
    'https://example.blogspot.com/2024/01/hello.html',
    'post',
    {
      blog: 'example',
      domain: 'blogspot.com',
      year: '2024',
      month: '01',
      slug: 'hello',
      scheme: 'https',
    },
  ],
  [
    'https://example.blogspot.com/2024/01/some-post.html',
    'post',
    {
      blog: 'example',
      domain: 'blogspot.com',
      year: '2024',
      month: '01',
      slug: 'some-post',
      scheme: 'https',
    },
  ],
  [
    'https://example.blogspot.zz',
    'blog',
    { blog: 'example', domain: 'blogspot.zz', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.blogspot.com/2024/01/some-post.HTML',
    'post',
    {
      blog: 'example',
      domain: 'blogspot.com',
      year: '2024',
      month: '01',
      slug: 'some-post',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.blogspot.com/',
  'https://www.blogger.com/static/v1/jsbin/2975350028-ieretrofit.js',
  'https://blog.example.blogspot.com',
  'https://www.blogspot.com',
  'https://blogspot.com',
  'https://example.com/',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.blogspot.com/search/label/News',
    'label',
    { label: 'News', scheme: 'https', host: 'example.blogspot.com' },
  ],
  [
    'https://example.com/search/label/News',
    'label',
    { label: 'News', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.blogspot.com/2024/01/hello.html',
    'post',
    { year: '2024', month: '01', slug: 'hello', scheme: 'https', host: 'example.blogspot.com' },
  ],
  [
    'https://example.com/2024/01/hello.html',
    'post',
    { year: '2024', month: '01', slug: 'hello', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/2024/01/hello.htm', 'blog', { scheme: 'https', host: 'example.com' }],
  ['https://example.blogspot.co.uk/', 'blog', { scheme: 'https', host: 'example.blogspot.co.uk' }],
  ['https://example.com/about', 'blog', { scheme: 'https', host: 'example.com' }],
]

describe('blogspot', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.blogspot.com/Search/label/technology'
    const page = blogspot.readUrl(value)

    expect(page?.key).toBe('label')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(blogspot, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(blogspot.readUrl(value)).toBeUndefined()
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(blogspot, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(blogspot, [value, key, params], true)
    })
  })
})
