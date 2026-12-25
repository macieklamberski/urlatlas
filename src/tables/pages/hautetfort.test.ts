import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { hautetfort } from './hautetfort.js'

const pageCases: Array<PageCase> = [
  ['http://bob.hautetfort.com/', 'blog', { blog: 'bob', domain: 'hautetfort.com', scheme: 'http' }],
  [
    'http://carol.blogspirit.com/',
    'blog',
    { blog: 'carol', domain: 'blogspirit.com', scheme: 'http' },
  ],
  [
    'http://dave.blog.blogspirit-business.com/',
    'blog',
    { blog: 'dave', domain: 'blog.blogspirit-business.com', scheme: 'http' },
  ],
  [
    'http://alice.hautetfort.com/archive/2016/06/15/erin-smith-5815631.html',
    'blog',
    {
      blog: 'alice',
      domain: 'hautetfort.com',
      scheme: 'http',
    },
  ],
  [
    'http://alice.hautetfort.com/about.html',
    'blog',
    { blog: 'alice', domain: 'hautetfort.com', scheme: 'http' },
  ],
  [
    'http://alice.hautetfort.com/a_contre-temps',
    'category',
    { blog: 'alice', domain: 'hautetfort.com', category: 'a_contre-temps', scheme: 'http' },
  ],
  [
    'http://alice.hautetfort.com/archives/category/histoire/index-2.html',
    'category',
    {
      blog: 'alice',
      domain: 'hautetfort.com',
      category: 'histoire',
      scheme: 'http',
    },
  ],
  [
    'https://carol.blogspirit.com/',
    'blog',
    { blog: 'carol', domain: 'blogspirit.com', scheme: 'https' },
  ],
  [
    'http://carol.blogspirit.com/atom.xml',
    'blog',
    { blog: 'carol', domain: 'blogspirit.com', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'http://alice.hautetfort.com/histoire/',
    'category',
    { blog: 'alice', domain: 'hautetfort.com', category: 'histoire', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.blogspirit.com/',
  'https://www.alice.hautetfort.com/',
  'https://www.hautetfort.com/',
  'https://www.hautetfort.com/explore/posts/tag/graveyard',
  'https://www.blogspirit.com/en/index.php',
  'https://hautetfort.com/',
  'https://example.com/histoire/',
  'https://example.com/',
]

describe('hautetfort', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(hautetfort, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hautetfort.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'http://alice.hautetfort.com/Archives/category/histoire/index-2.html'
    const page = hautetfort.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({
      blog: 'alice',
      domain: 'hautetfort.com',
      category: 'histoire',
      scheme: 'http',
    })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(hautetfort, [value, key, params], true)
    })
  })
})
