import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { textpattern } from './textpattern.js'

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/robots.txt', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/articles/1/hello',
    'section',
    { scheme: 'https', host: 'example.com', section: 'articles' },
  ],
  [
    'https://example.com/a%20b/',
    'section',
    { scheme: 'https', host: 'example.com', section: 'a b' },
  ],
  [
    'https://example.com/category',
    'section',
    { scheme: 'https', host: 'example.com', section: 'category' },
  ],
  [
    'https://example.com/category/News%20Items/',
    'category',
    { scheme: 'https', host: 'example.com', category: 'News Items' },
  ],
  [
    'https://example.com/index.php?c=news',
    'category',
    { scheme: 'https', host: 'example.com', category: 'news' },
  ],
  [
    'https://example.com/?c=news&s=articles',
    'category',
    { scheme: 'https', host: 'example.com', category: 'news' },
  ],
  [
    'https://example.com/index.php?s=articles',
    'section',
    { scheme: 'https', host: 'example.com', section: 'articles' },
  ],
  [
    'https://example.com/author/alice/',
    'author',
    { scheme: 'https', host: 'example.com', author: 'alice' },
  ],
  [
    'https://example.com/file_download/3/notes.zip',
    'download',
    { scheme: 'https', host: 'example.com', id: '3' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Category/news',
    'category',
    { category: 'news', scheme: 'https', host: 'example.com' },
  ],
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.com/rss?category=advisories',
    'category',
    {
      category: 'advisories',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/atom?category=advisories',
    'category',
    {
      category: 'advisories',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/rss?section=articles',
    'section',
    {
      section: 'articles',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/atom?section=articles',
    'section',
    {
      section: 'articles',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  ['https://example.com/rss', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/atom', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/rss/',
    'site',
    {
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/rss/?category=news',
    'category',
    {
      category: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/rss/?section=news',
    'section',
    {
      section: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/atom/',
    'site',
    {
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/atom/?category=news',
    'category',
    {
      category: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/atom/?section=news',
    'section',
    {
      section: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/rss?category=advisories', 'https://example.com/?c=advisories'],
  ['https://example.com/atom?category=advisories', 'https://example.com/?c=advisories'],
  ['https://example.com/rss?section=articles', 'https://example.com/?s=articles'],
  ['https://example.com/atom?section=articles', 'https://example.com/?s=articles'],
  ['https://example.com/rss', 'https://example.com/'],
  ['https://example.com/atom', 'https://example.com/'],
  ['https://example.com/rss/', 'https://example.com/'],
  ['https://example.com/rss/?category=news', 'https://example.com/?c=news'],
  ['https://example.com/rss?limit=5&area=link', 'https://example.com/'],
]

describe('textpattern', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(textpattern, [value, key, params], false, { isAnyHost: true })
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(textpattern.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(textpattern, [value, key, params], false, { base: [] })
  })

  it('should read a page under a site root on a sub-path', () => {
    const value = 'https://example.com/blog/articles/1/hello'
    const options = { base: '/blog' }
    const page: UrlMatch<string, UrlRow> | undefined = textpattern.readUrl(value, options)

    expect(page?.key).toBe('section')
    expect(page?.values).toEqual({
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
      section: 'articles',
    })
  })

  it('should return undefined for a page outside the site root', () => {
    const value = 'https://example.com/articles/1/hello'
    const options = { base: '/blog' }

    expect(textpattern.readUrl(value, options)).toBeUndefined()
  })

  it('should return undefined for a page read without a host', () => {
    expect(textpattern.readUrl('https://example.com/articles/1/hello')).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/CAtegory/news'
    const options = { isAnyHost: true }
    const page = textpattern.readUrl(value, options)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(textpattern, [value, key, params], true, { base: [] })
      },
    )
  })
})
