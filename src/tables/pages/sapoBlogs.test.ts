import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { sapoBlogs } from './sapoBlogs.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice.blogs.sapo.pt/',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/2024/05/',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/a-new-address-1234567',
    'post',
    {
      blog: 'alice',
      domain: 'blogs.sapo.pt',
      slug: 'a-new-address',
      postId: '1234567',
      scheme: 'https',
    },
  ],
  [
    'https://alice.blogs.sapo.pt/12345.html',
    'post',
    { blog: 'alice', domain: 'blogs.sapo.pt', postId: '12345', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/?skip=20&tag=ant%C3%B3nio+costa',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'antónio costa', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/?skip=20&tag=',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/a-new-address-123',
    'post',
    {
      blog: 'alice',
      domain: 'blogs.sapo.pt',
      slug: 'a-new-address',
      postId: '123',
      scheme: 'https',
    },
  ],
  [
    'http://alice.blogs.sapo.pt/',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'http' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/blogs/',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'blogs', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/fim+de+ano+2010/11/',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'fim de ano 2010/11', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.blogs.sapo.pt/tag/blogs',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'blogs', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/ant%C3%B3nio+costa',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'antónio costa', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/fim+de+ano+2010/11',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'fim de ano 2010/11', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/TAG/blogs',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'blogs', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/don%27t+kill+%28me%29%21',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: "don't kill (me)!", scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/a-new-address-1234567/',
    'post',
    {
      blog: 'alice',
      domain: 'blogs.sapo.pt',
      slug: 'a-new-address',
      postId: '1234567',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.blogs.sapo.pt/',
  'https://www.blogs.sapo.pt/',
  'https://blogs.sapo.pt/',
  'https://alice.sapo.pt/',
  'https://example.com/',
]

describe('sapoBlogs', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.blogs.sapo.pt/TAG/blogs'
    const page = sapoBlogs.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(sapoBlogs, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sapoBlogs.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(sapoBlogs, [value, key, params], true)
    })
  })
})
