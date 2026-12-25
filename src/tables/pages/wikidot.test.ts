import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wikidot } from './wikidot.js'

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/t-12345/a-title',
    'thread',
    { threadId: '12345', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/c-678/general',
    'category',
    { categoryId: '678', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/forum:start', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.wikidot.com/page', 'site', { scheme: 'https', host: 'example.wikidot.com' }],
  ['https://example.com/page', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://alice.wikidot.com/page', 'site', { scheme: 'https', host: 'alice.wikidot.com' }],
  ['http://alice.wikidot.com/page', 'site', { scheme: 'http', host: 'alice.wikidot.com' }],
  [
    'https://alice.wikidot.com/forum/t-12345/a-title',
    'thread',
    { threadId: '12345', scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/site-changes.xml',
    'site',
    { scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/page/comments-1234567.xml',
    'site',
    { scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/front/en:start/news.xml',
    'site',
    { scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/pages/pagename/blog:_start/category/blog/limit/10/t/My+Blog',
    'site',
    {
      scheme: 'https',
      host: 'alice.wikidot.com',
    },
  ],
]

describe('wikidot', () => {
  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(wikidot, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word', () => {
    const value = 'https://example.com/Forum/t-12345/a-title'
    const options = { isAnyHost: true }
    const page = wikidot.readUrl(value, options)

    expect(page?.key).toBe('thread')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({ threadId: '12345', scheme: 'https', host: 'example.com' })
  })
})
