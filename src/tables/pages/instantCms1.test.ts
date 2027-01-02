import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { instantCms1 } from './instantCms1.js'

const pageCases: Array<PageCase> = [
  ['https://example.com/board/read5.html', 'ad', { host: 'example.com', adId: '5' }],
  [
    'https://example.com/rss/comments/boarditem-5/feed.rss',
    'ad',
    { host: 'example.com', adId: '5' },
  ],
  ['https://example.com/blogs', 'section', { host: 'example.com', section: 'blogs' }],
  ['https://example.com/board', 'section', { host: 'example.com', section: 'board' }],
  ['https://example.com/board/readme.html', 'section', { host: 'example.com', section: 'board' }],
  ['https://example.com/catalog', 'section', { host: 'example.com', section: 'catalog' }],
  ['https://example.com/comments', 'section', { host: 'example.com', section: 'comments' }],
  ['https://example.com/forum', 'section', { host: 'example.com', section: 'forum' }],
  ['https://example.com/maps', 'section', { host: 'example.com', section: 'maps' }],
  ['https://example.com/blogs/example-blog', 'section', { host: 'example.com', section: 'blogs' }],
  [
    'https://example.com/rss/forum/all/feed.rss',
    'section',
    { host: 'example.com', section: 'forum' },
  ],
  [
    'https://example.com/rss/board/3/feed.rss',
    'section',
    { host: 'example.com', section: 'board', categoryId: '3' },
  ],
  ['https://example.com/', 'site', { host: 'example.com' }],
  ['https://example.com/rss/content/all/feed.rss', 'site', { host: 'example.com' }],
  ['https://example.com/news/example.html', 'site', { host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/rss/forum/all/feed.rss/',
    'section',
    { host: 'example.com', section: 'forum' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/rss/comments/boarditem-5/feed.rss', 'https://example.com/board/read5.html'],
  ['https://example.com/rss/forum/all/feed.rss', 'https://example.com/forum'],
  ['https://example.com/rss/board/3/feed.rss', 'https://example.com/board'],
  ['https://example.com/rss/content/all/feed.rss', 'https://example.com/'],
]

const refusedPageValues: Array<string> = ['https://example.com/', 'https://example.com/blogs']

describe('instantCms1', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(instantCms1, [value, key, params], false, { isAnyHost: true })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(instantCms1.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(instantCms1.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(instantCms1, [value, key, params], true, { isAnyHost: true })
    })
  })
})
