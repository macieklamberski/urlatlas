import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pluxml } from './pluxml.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/index.php?categorie1/news',
    'category',
    { categoryId: '1', slug: 'news', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/categorie1/news',
    'category',
    { categoryId: '1', slug: 'news', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?categorie1/news/page2',
    'category',
    {
      page: 'page2',
      categoryId: '1',
      slug: 'news',
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
    },
  ],
  [
    'https://example.com/blog/index.php?article30/hello',
    'article',
    { articleId: '30', slug: 'hello', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/article30/hello',
    'article',
    { articleId: '30', slug: 'hello', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/index.php?tag/news',
    'tag',
    { tag: 'news', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/tag/news',
    'tag',
    { tag: 'news', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/?categorie1/news',
    'category',
    { categoryId: '1', slug: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/?categorie1/news/page2',
    'category',
    { categoryId: '1', slug: 'news', page: 'page2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/?article30/hello',
    'article',
    { articleId: '30', slug: 'hello', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/?tag/news', 'tag', { tag: 'news', scheme: 'https', host: 'example.com' }],
  ['https://example.com/categories/news', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/articles/hello', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php?static2/about', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/feed.php?rss/tag/news',
    'tag',
    { tag: 'news', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/feed.php?rss/categorie1',
    'category',
    { categoryId: '1', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/feed.php?rss/commentaires/article30',
    'article',
    { articleId: '30', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/feed/rss/categorie1',
    'category',
    { categoryId: '1', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/feed/rss/commentaires/article30',
    'article',
    { articleId: '30', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/blog/Categorie1/news',
    'category',
    { categoryId: '1', slug: 'news', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
]

describe('pluxml', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(pluxml, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(pluxml, [value, key, params], true, { isAnyHost: true })
    })
  })
})
