import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { blogmn } from './blogmn.js'

const pageCases: Array<PageCase> = [
  ['https://borgotsoi.blogmn.net/', 'blog', { host: 'borgotsoi.blogmn.net' }],
  ['https://borgotsoi.blogmn.net/rss/', 'blog', { host: 'borgotsoi.blogmn.net' }],
  ['https://borgotsoi.blogmn.net/feeds/posts/', 'blog', { host: 'borgotsoi.blogmn.net' }],
  ['https://borgotsoi.blogmn.net/feeds/comments/', 'blog', { host: 'borgotsoi.blogmn.net' }],
  ['https://borgotsoi.blogmn.net/117246/niitlel.html', 'blog', { host: 'borgotsoi.blogmn.net' }],
  ['https://www.blogmn.net/home', 'home', {}],
  ['https://www.blogmn.net/', 'home', {}],
  ['https://www.blogmn.net/rss/', 'home', {}],
  ['https://www.blogmn.net/feeds/posts/', 'home', {}],
]

const edgePageCases: Array<PageCase> = [['https://blogmn.net/home', 'home', {}]]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://borgotsoi.blogmn.net/117246/niitlel.html', 'https://borgotsoi.blogmn.net/'],
  ['https://www.blogmn.net/rss/', 'https://www.blogmn.net/home'],
]

describe('blogmn', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(blogmn, [value, key, params], false)
  })

  it('should return undefined for a user profile', () => {
    const value = 'https://www.blogmn.net/profiles/borgotsoi/'

    expect(blogmn.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(blogmn, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(blogmn.getMainUrl(value)).toBe(expected)
  })
})
