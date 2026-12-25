import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { weebly } from './weebly.js'

const pageCases: Array<PageCase> = [
  [
    'https://mysite.weebly.com/about.html',
    'page',
    { host: 'mysite.weebly.com', page: 'about', scheme: 'https' },
  ],
  [
    'https://mysite.weebly.com/about.php',
    'blog',
    { host: 'mysite.weebly.com', page: 'about', extension: 'php', scheme: 'https' },
  ],
  [
    'https://example.weebly.com/articles',
    'page',
    { host: 'example.weebly.com', page: 'articles', scheme: 'https' },
  ],
  [
    'https://example.weebly.com/favicon.ico',
    'blog',
    { host: 'example.weebly.com', page: 'favicon', extension: 'ico', scheme: 'https' },
  ],
  ['https://example.weebly.com/blog', 'blog', { host: 'example.weebly.com', scheme: 'https' }],
  ['https://example.weebly.com/', 'home', { host: 'example.weebly.com', scheme: 'https' }],
  ['https://example.weebly.com', 'home', { host: 'example.weebly.com', scheme: 'https' }],
  [
    'https://example.weebly.com/1/feed',
    'blog',
    { host: 'example.weebly.com', page: '1', scheme: 'https' },
  ],
  ['http://alice.weebly.com/5', 'page', { host: 'alice.weebly.com', page: '5', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://mysite.weebly.com/About.HTML',
    'page',
    { host: 'mysite.weebly.com', page: 'About', scheme: 'https' },
  ],
  [
    'https://example.weebly.com/Blog.html',
    'blog',
    { host: 'example.weebly.com', scheme: 'https', extension: 'html' },
  ],
  ['https://example.weebly.com/Blog', 'blog', { host: 'example.weebly.com', scheme: 'https' }],
  ['https://example.weebly.com/BLOG/feed', 'blog', { host: 'example.weebly.com', scheme: 'https' }],
  [
    'https://example.weebly.com/articles/',
    'page',
    { host: 'example.weebly.com', page: 'articles', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.weebly.com',
  'https://weebly.com',
  'https://www.weebly.com',
  'https://example.com',
]

describe('weebly', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(weebly, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(weebly.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(weebly, [value, key, params], true)
    })
  })
})
