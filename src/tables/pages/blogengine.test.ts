import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { blogengine } from './blogengine.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.com/blog/category/feed/Gardening.aspx',
    'https://example.com/blog/category/Gardening.aspx',
  ],
  ['https://example.com/blog/archive.aspx', 'https://example.com/blog/'],
  ['https://example.com/?tag=tomatoes', 'https://example.com/?tag=/tomatoes'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
    'category',
    {
      categoryId: '63d6b200-9917-4949-ae5f-1f192b8bc98b',
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
    },
  ],
  [
    'https://example.com/category/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
    'category',
    { categoryId: '63d6b200-9917-4949-ae5f-1f192b8bc98b', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/category/feed/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
    'category',
    { categoryId: '63d6b200-9917-4949-ae5f-1f192b8bc98b', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/syndication.axd?author=anna',
    'author',
    { author: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/syndication.axd?post=27aa889f-cc02-4a0e-9c73-618e4511eb4d',
    'post',
    { postId: '27aa889f-cc02-4a0e-9c73-618e4511eb4d', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/syndication.axd?tag=tomatoes',
    'tag',
    { tag: 'tomatoes', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/category/Gardening.aspx',
    'category',
    { category: 'Gardening', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/category/feed/Gardening.aspx',
    'category',
    { category: 'Gardening', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/category/Gardening',
    'category',
    { category: 'Gardening', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/category/feed/Gardening',
    'category',
    { category: 'Gardening', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/category/anna.berg',
    'category',
    { category: 'anna.berg', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/author/anna.aspx',
    'author',
    { author: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/author/anna',
    'author',
    { author: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/post.aspx?id=27aa889f-cc02-4a0e-9c73-618e4511eb4d',
    'post',
    {
      postId: '27aa889f-cc02-4a0e-9c73-618e4511eb4d',
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
    },
  ],
  [
    'https://example.com/post/2014/06/05/Winter-sowing.aspx',
    'post',
    { post: ['2014', '06', '05', 'Winter-sowing'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/post/feed/2014/06/05/Winter-sowing.aspx',
    'post',
    { post: ['2014', '06', '05', 'Winter-sowing'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/post/winter-sowing',
    'post',
    { post: ['winter-sowing'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/post/feed/winter-sowing',
    'post',
    { post: ['winter-sowing'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/?tag=/tomatoes',
    'tag',
    { tag: 'tomatoes', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/?tag=tomatoes',
    'tag',
    { tag: 'tomatoes', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/page/about',
    'home',
    { page: 'about', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2014/06/default.aspx',
    'home',
    { year: '2014', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/2014/06/default.aspx',
    'home',
    { year: '2014', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/2014/06/default',
    'home',
    { year: '2014', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/calendar/default.aspx', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog/', 'home', { scheme: 'https', host: 'example.com', base: ['blog'] }],
  [
    'https://example.com/blog/default.aspx',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/archive',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/archive.aspx',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/contact',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/contact.aspx',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/search',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/search.aspx',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/syndication.axd',
    'home',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Author/anna',
    'author',
    { author: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/author/anna/',
    'author',
    { author: 'anna', scheme: 'https', host: 'example.com' },
  ],
]

describe('blogengine', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    const options = { isAnyHost: true }

    expectRead(blogengine, [value, key, params], false, options)
  })

  it('should return undefined for another file of a blog', () => {
    const value = 'https://example.com/blog/rsd.axd'
    const options = { isAnyHost: true }

    expect(blogengine.readUrl(value, options)).toBeUndefined()
  })

  it('should return undefined for the login of a blog', () => {
    const value = 'https://example.com/blog/Account/login.aspx'
    const options = { isAnyHost: true }

    expect(blogengine.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }

      expectRead(blogengine, [value, key, params], true, options)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    const options = { isAnyHost: true }

    expect(blogengine.getMainUrl(value, options)).toBe(expected)
  })
})
