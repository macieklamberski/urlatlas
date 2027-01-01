import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { dotclear } from './dotclear.js'

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'blog', { host: 'example.com' }],
  ['https://example.com/photo/', 'blog', { host: 'example.com', base: ['photo'] }],
  ['https://example.com/page/2', 'blog', { host: 'example.com', pageNumber: '2' }],
  ['https://example.com/archive', 'blog', { host: 'example.com' }],
  ['https://example.com/photo/archive', 'blog', { host: 'example.com', base: ['photo'] }],
  ['https://example.com/contact', 'blog', { host: 'example.com' }],
  ['https://example.com/photo/contact', 'blog', { host: 'example.com', base: ['photo'] }],
  ['https://example.com/tags', 'blog', { host: 'example.com' }],
  ['https://example.com/series', 'blog', { host: 'example.com' }],
  [
    'https://example.com/post/2026/12/31/Example',
    'blog',
    { host: 'example.com', path: ['2026', '12', '31', 'Example'] },
  ],
  ['https://example.com/pages/about', 'blog', { host: 'example.com', path: ['about'] }],
  ['https://example.com/archive/2026/12', 'blog', { host: 'example.com', path: ['2026', '12'] }],
  [
    'https://example.com/category/Travel/Alps',
    'category',
    { host: 'example.com', category: ['Travel', 'Alps'] },
  ],
  [
    'https://example.com/photo/category/Travel/page/2',
    'category',
    { host: 'example.com', base: ['photo'], category: ['Travel'], pageNumber: '2' },
  ],
  ['https://example.com/tag/spring', 'tag', { host: 'example.com', tag: 'spring' }],
  [
    'https://example.com/tag/spring/page/2',
    'tag',
    { host: 'example.com', tag: 'spring', pageNumber: '2' },
  ],
  [
    'https://example.com/serie/Small%20walks',
    'series',
    { host: 'example.com', series: 'Small walks' },
  ],
  ['https://example.com/feed/atom', 'blog', { host: 'example.com' }],
  ['https://example.com/feed/rss2', 'blog', { host: 'example.com' }],
  ['https://example.com/feed/atom/comments', 'blog', { host: 'example.com' }],
  ['https://example.com/feed/rss2/comments', 'blog', { host: 'example.com' }],
  ['https://example.com/feed/atom/comments/17', 'blog', { host: 'example.com', postId: '17' }],
  ['https://example.com/feed/rss2/comments/17', 'blog', { host: 'example.com', postId: '17' }],
  [
    'https://example.com/feed/category/Travel/Alps/atom',
    'category',
    { host: 'example.com', category: ['Travel', 'Alps'] },
  ],
  [
    'https://example.com/feed/category/Travel/Alps/rss2',
    'category',
    { host: 'example.com', category: ['Travel', 'Alps'] },
  ],
  [
    'https://example.com/feed/category/Travel/Alps/atom/comments',
    'category',
    { host: 'example.com', category: ['Travel', 'Alps'] },
  ],
  [
    'https://example.com/feed/category/Travel/Alps/rss2/comments',
    'category',
    { host: 'example.com', category: ['Travel', 'Alps'] },
  ],
  ['https://example.com/feed/tag/spring/atom', 'tag', { host: 'example.com', tag: 'spring' }],
  ['https://example.com/feed/tag/spring/rss2', 'tag', { host: 'example.com', tag: 'spring' }],
  [
    'https://example.com/feed/tag/spring/atom/comments',
    'tag',
    { host: 'example.com', tag: 'spring' },
  ],
  [
    'https://example.com/feed/tag/spring/rss2/comments',
    'tag',
    { host: 'example.com', tag: 'spring' },
  ],
  [
    'https://example.com/feed/serie/Small%20walks/atom',
    'series',
    { host: 'example.com', series: 'Small walks' },
  ],
  [
    'https://example.com/feed/serie/Small%20walks/rss2',
    'series',
    { host: 'example.com', series: 'Small walks' },
  ],
  [
    'https://example.com/feed/serie/Small%20walks/atom/comments',
    'series',
    { host: 'example.com', series: 'Small walks' },
  ],
  [
    'https://example.com/feed/serie/Small%20walks/rss2/comments',
    'series',
    { host: 'example.com', series: 'Small walks' },
  ],
  ['https://example.com/feed/fr/atom', 'blog', { host: 'example.com', language: 'fr' }],
  ['https://example.com/feed/fr/rss2', 'blog', { host: 'example.com', language: 'fr' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://example.com/tag/spring/', 'tag', { host: 'example.com', tag: 'spring' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.com/feed/category/Travel/Alps/atom',
    'https://example.com/category/Travel/Alps',
  ],
  ['https://example.com/photo/feed/atom/comments/17', 'https://example.com/photo/'],
  ['https://example.com/tag/spring/page/2', 'https://example.com/tag/spring'],
]

const refusedPageValues: Array<string> = ['https://example.com/', 'https://example.com/feed/atom']

describe('dotclear', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(dotclear, [value, key, params], false, { isAnyHost: true })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(dotclear.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(dotclear.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(dotclear, [value, key, params], true, { isAnyHost: true })
    })
  })
})
