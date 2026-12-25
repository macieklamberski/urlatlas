import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { typecho } from './typecho.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/usr/themes/default/style.css',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/usr/themes/default/style.css',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/usr/plugins/Links/links.js',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
]

const rootPageCases: Array<PageCase> = [
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/page/2/', 'home', { page: '2', scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php/page/2',
    'home',
    { page: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/archives/13/',
    'page',
    { directory: ['archives', '13'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/archives/13.html',
    'page',
    { path: ['archives', '13.html'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/archives/13/',
    'page',
    { directory: ['archives', '13'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/archives/13.html',
    'page',
    { path: ['archives', '13.html'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/page/2/archive',
    'page',
    { path: ['page', '2', 'archive'], scheme: 'https', host: 'example.com' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.com/archives//13/',
    'page',
    { directory: ['archives', '13'], scheme: 'https', host: 'example.com' },
  ],
]

const feedPageCases: Array<PageCase> = [
  ['https://example.com/feed/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/rss/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/atom/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/comments/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/rss/comments/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/atom/comments/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php/feed/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php/feed/rss/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php/feed/atom/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php/feed/comments/',
    'home',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/feed/rss/comments/',
    'home',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/feed/atom/comments/',
    'home',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/feed/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/atom/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/rss/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/atom/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/atom/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/rss/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/atom/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/feed/', 'https://example.com/'],
  ['https://example.com/feed/rss/', 'https://example.com/'],
  ['https://example.com/feed/atom/', 'https://example.com/'],
  ['https://example.com/feed/comments/', 'https://example.com/'],
  ['https://example.com/feed/rss/comments/', 'https://example.com/'],
  ['https://example.com/feed/atom/comments/', 'https://example.com/'],
  ['https://example.com/index.php/feed/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/rss/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/atom/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/comments/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/rss/comments/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/atom/comments/', 'https://example.com/index.php'],
  ['https://example.com/feed/category/news/', 'https://example.com/category/news/'],
  ['https://example.com/feed/rss/category/news/', 'https://example.com/category/news/'],
  ['https://example.com/feed/atom/category/news/', 'https://example.com/category/news/'],
  [
    'https://example.com/index.php/feed/category/news/',
    'https://example.com/index.php/category/news/',
  ],
  [
    'https://example.com/index.php/feed/rss/category/news/',
    'https://example.com/index.php/category/news/',
  ],
  [
    'https://example.com/index.php/feed/atom/category/news/',
    'https://example.com/index.php/category/news/',
  ],
  ['https://example.com/feed/archives/13.html', 'https://example.com/archives/13.html'],
  ['https://example.com/feed/rss/archives/13.html', 'https://example.com/archives/13.html'],
  ['https://example.com/feed/atom/archives/13.html', 'https://example.com/archives/13.html'],
  [
    'https://example.com/index.php/feed/archives/13.html',
    'https://example.com/index.php/archives/13.html',
  ],
  [
    'https://example.com/index.php/feed/rss/archives/13.html',
    'https://example.com/index.php/archives/13.html',
  ],
  [
    'https://example.com/index.php/feed/atom/archives/13.html',
    'https://example.com/index.php/archives/13.html',
  ],
]

describe('typecho', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(typecho, [value, key, params], false, { isAnyHost: true })
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(typecho.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(typecho, [value, key, params], false, { isAnyHost: true })
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(typecho, [value, key, params], false, { base: [] })
  })

  describe('edge spellings', () => {
    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(typecho, [value, key, params], true, { base: [] })
      },
    )
  })

  it('should read a page under the root its assets name', () => {
    const value = 'https://example.com/blog/category/news/'
    const options = { base: ['blog'] }
    const expected = {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
    }
    const page = typecho.readUrl(value, options)

    expect(page?.values).toEqual(expected)
  })

  it('should return undefined for a page outside the root its assets name', () => {
    const value = 'https://example.com/other/post.html'
    const options = { base: ['blog'] }

    expect(typecho.readUrl(value, options)).toBeUndefined()
  })
})
