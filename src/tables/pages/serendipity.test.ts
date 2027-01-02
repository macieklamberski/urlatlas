import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { serendipity } from './serendipity.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/categories/2-Development',
    'category',
    { categoryId: '2', name: 'Development', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/categories/2-Development/P2.html',
    'category',
    { categoryId: '2', name: 'Development', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?/categories/2-Development',
    'category',
    { categoryId: '2', name: 'Development', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/feeds/categories/2-Development.rss',
    'category',
    { categoryId: '2', name: 'Development', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?/feeds/categories/2-Development.rss',
    'category',
    { categoryId: '2', name: 'Development', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?/categories/2-Development/P2.html',
    'category',
    {
      categoryId: '2',
      name: 'Development',
      page: 'P2.html',
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
    },
  ],
  [
    'https://example.com/blog/authors/3-Alice-Smith',
    'author',
    { authorId: '3', name: 'Alice-Smith', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/authors/3-Alice-Smith/P2.html',
    'author',
    { authorId: '3', name: 'Alice-Smith', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?/authors/3-Alice-Smith',
    'author',
    { authorId: '3', name: 'Alice-Smith', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/feeds/authors/3-Alice-Smith.rss',
    'author',
    { authorId: '3', name: 'Alice-Smith', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?/feeds/authors/3-Alice-Smith.rss',
    'author',
    { authorId: '3', name: 'Alice-Smith', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?/authors/3-Alice-Smith/P2.html',
    'author',
    {
      authorId: '3',
      name: 'Alice-Smith',
      page: 'P2.html',
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
    },
  ],
  [
    'https://example.com/categories/2-Web-Design',
    'category',
    { categoryId: '2', name: 'Web-Design', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/archives/12-Hello.html', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/rss.php?version=2.0&category=2',
    'category',
    { version: '2.0', categoryId: '2', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/rss.php?category=2',
    'category',
    { categoryId: '2', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/blog/Categories/2-Development',
    'category',
    { categoryId: '2', name: 'Development', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.com/blog/index.php?/categories/2-Development',
    'https://example.com/blog/index.php?/categories/2-Development',
  ],
  [
    'https://example.com/blog/categories/2-Development',
    'https://example.com/blog/index.php?/categories/2-Development',
  ],
  [
    'https://example.com/blog/index.php?/authors/3-Alice-Smith',
    'https://example.com/blog/index.php?/authors/3-Alice-Smith',
  ],
  [
    'https://example.com/blog/authors/3-Alice-Smith',
    'https://example.com/blog/index.php?/authors/3-Alice-Smith',
  ],
]

describe('serendipity', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(serendipity, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(serendipity, [value, key, params], true, { isAnyHost: true })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(serendipity.getMainUrl(value, options)).toBe(expected)
    })
  })
})
