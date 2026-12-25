import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { tumblr } from './tumblr.js'

const pageCases: Array<PageCase> = [
  ['http://example.tumblr.com/post/123', 'blog', { scheme: 'http', blog: 'example' }],
  ['https://tumblr.com/example', 'blog', { scheme: 'https', blog: 'example' }],
  ['https://tumblr.com/blog/example', 'blog', { scheme: 'https', blog: 'example' }],
  ['https://tumblr.com/blog/view', 'app', { scheme: 'https' }],
  ['https://example.tumblr.com/rss', 'blog', { scheme: 'https', blog: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.tumblr.com/example/123/example-post', 'blog', { scheme: 'https', blog: 'example' }],
  ['https://www.tumblr.com/example/tagged', 'blog', { scheme: 'https', blog: 'example' }],
  [
    'https://www.tumblr.com/example/Tagged/updates',
    'tag',
    { scheme: 'https', blog: 'example', tag: 'updates' },
  ],
  ['https://www.tumblr.com/Blog/view/example', 'blog', { scheme: 'https', blog: 'example' }],
  ['https://www.tumblr.com/blog/example/drafts', 'blog', { scheme: 'https', blog: 'example' }],
  ['https://www.tumblr.com/blog/view/', 'app', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example.tumblr.com/',
  'https://tumblr.com',
  'https://www.tumblr.com/',
  'https://www.tumblr.com/robots.txt',
  'https://www.tumblr.com/alice@example.org',
  'https://blog.example.tumblr.com',
  'https://example.com',
]

describe('tumblr', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.tumblr.com/Tagged/updates'
    const expected = 'tag'
    const page = tumblr.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(tumblr, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(tumblr.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(tumblr, [value, key, params], true)
    })
  })
})
