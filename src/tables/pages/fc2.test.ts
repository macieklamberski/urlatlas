import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { fc2 } from './fc2.js'

const pageCases: Array<PageCase> = [
  ['https://someone.blog.fc2.com/', 'blog', { host: 'someone.blog.fc2.com', scheme: 'https' }],
  [
    'https://someone.blog123.fc2.com/',
    'blog',
    { host: 'someone.blog123.fc2.com', scheme: 'https' },
  ],
  ['https://someone.fc2.net/', 'blog', { host: 'someone.fc2.net', scheme: 'https' }],
  [
    'https://someone.blog.fc2.com/blog-category-12-2.html',
    'category',
    { host: 'someone.blog.fc2.com', category: '12', pageNumber: '2', scheme: 'https' },
  ],
  [
    'https://someone.fc2.net/?tag=%E6%97%85',
    'tag',
    { host: 'someone.fc2.net', tag: '旅', scheme: 'https' },
  ],
  ['https://example.blog.fc2.com/', 'blog', { host: 'example.blog.fc2.com', scheme: 'https' }],
  ['http://example.blog26.fc2.com/', 'blog', { host: 'example.blog26.fc2.com', scheme: 'http' }],
  [
    'https://example.blog.fc2.com/blog-entry-1.html',
    'blog',
    { host: 'example.blog.fc2.com', scheme: 'https' },
  ],
  [
    'http://example.blog26.fc2.com/blog-category-12.html',
    'category',
    { host: 'example.blog26.fc2.com', category: '12', scheme: 'http' },
  ],
  [
    'https://example.fc2.net/?tag=example',
    'tag',
    { host: 'example.fc2.net', tag: 'example', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.someone.fc2.net/',
  'https://www.someone.blog.fc2.com/',
  'https://www.blog.fc2.com/',
  'https://blog.fc2.com/',
  'http://someone.blog126.fc2blog.us/',
  'https://fc2.com/',
  'https://example.web.fc2.com/',
  'https://example.com/',
]

describe('fc2', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(fc2, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(fc2.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://someone.blog.fc2.com/Blog-category-12-2.html'
    const page = fc2.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })
})
