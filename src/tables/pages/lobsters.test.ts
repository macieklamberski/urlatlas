import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { lobsters } from './lobsters.js'

const pageCases: Array<PageCase> = [
  [
    'https://lobste.rs/t/programming',
    'tag',
    { host: 'lobste.rs', tags: 'programming', scheme: 'https' },
  ],
  [
    'https://lobste.rs/t/programming,security',
    'tag',
    { host: 'lobste.rs', tags: 'programming,security', scheme: 'https' },
  ],
  ['https://lobste.rs/t/c++', 'tag', { host: 'lobste.rs', tags: 'c++', scheme: 'https' }],
  [
    'https://lobste.rs/categories/compsci',
    'category',
    { host: 'lobste.rs', category: 'compsci', scheme: 'https' },
  ],
  [
    'https://lobste.rs/categories/compsci.rss',
    'category',
    { host: 'lobste.rs', category: 'compsci', scheme: 'https' },
  ],
  [
    'https://lobste.rs/domains/example.com',
    'domain',
    { host: 'lobste.rs', domain: 'example.com', scheme: 'https' },
  ],
  [
    'https://lobste.rs/origins/github.com%2Falice',
    'origin',
    { host: 'lobste.rs', origin: 'github.com/alice', scheme: 'https' },
  ],
  [
    'https://lobste.rs/origins/github.com%2Falice.rss',
    'origin',
    { host: 'lobste.rs', origin: 'github.com/alice', scheme: 'https' },
  ],
  [
    'https://lobste.rs/origins/github.com%2Falice/page/2',
    'origin',
    { host: 'lobste.rs', origin: 'github.com/alice', pageNumber: '2', scheme: 'https' },
  ],
  ['https://lobste.rs/~alice', 'user', { host: 'lobste.rs', username: 'alice', scheme: 'https' }],
  ['https://lobste.rs/~bob/', 'user', { host: 'lobste.rs', username: 'bob', scheme: 'https' }],
  [
    'https://lobste.rs/~bob/stories',
    'user',
    { host: 'lobste.rs', username: 'bob', scheme: 'https' },
  ],
  ['https://lobste.rs/~Bob', 'user', { host: 'lobste.rs', username: 'Bob', scheme: 'https' }],
  ['https://lobste.rs/top/1d', 'top', { host: 'lobste.rs', period: '1d', scheme: 'https' }],
  ['https://lobste.rs/top', 'top', { host: 'lobste.rs', scheme: 'https' }],
  [
    'https://lobste.rs/top/1y/page/2',
    'top',
    { host: 'lobste.rs', period: '1y', pageNumber: '2', scheme: 'https' },
  ],
  ['https://lobste.rs/top/2y', 'top', { host: 'lobste.rs', period: '2y', scheme: 'https' }],
  ['https://lobste.rs/~@invalid', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/t/a', 'tag', { host: 'lobste.rs', tags: 'a', scheme: 'https' }],
  ['https://lobste.rs/t/rust.lang', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/~a', 'user', { host: 'lobste.rs', username: 'a', scheme: 'https' }],
  ['https://lobste.rs/~alice.old', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/newest', 'newest', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/comments', 'comments', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/s/abc123/some_story', 'home', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/~bob', 'user', { host: 'lobste.rs', username: 'bob', scheme: 'https' }],
  ['https://lobste.rs/top/3d', 'top', { host: 'lobste.rs', period: '3d', scheme: 'https' }],
  ['https://lobste.rs/top/3d.rss', 'top', { host: 'lobste.rs', period: '3d', scheme: 'https' }],
  ['https://lobste.rs/top/1w', 'top', { host: 'lobste.rs', period: '1w', scheme: 'https' }],
  ['https://lobste.rs/top/1w.rss', 'top', { host: 'lobste.rs', period: '1w', scheme: 'https' }],
  ['https://lobste.rs/top/1m', 'top', { host: 'lobste.rs', period: '1m', scheme: 'https' }],
  ['https://lobste.rs/top/1m.rss', 'top', { host: 'lobste.rs', period: '1m', scheme: 'https' }],
  ['https://lobste.rs/top/1y', 'top', { host: 'lobste.rs', period: '1y', scheme: 'https' }],
  ['https://lobste.rs/top/1y.rss', 'top', { host: 'lobste.rs', period: '1y', scheme: 'https' }],
  [
    'https://lobste.rs/t/programming.rss',
    'tag',
    { tags: 'programming', scheme: 'https', host: 'lobste.rs' },
  ],
  [
    'https://lobste.rs/t/programming,security.rss',
    'tag',
    { tags: 'programming,security', scheme: 'https', host: 'lobste.rs' },
  ],
  [
    'https://lobste.rs/domains/example.com.rss',
    'domain',
    { domain: 'example.com', scheme: 'https', host: 'lobste.rs' },
  ],
  [
    'https://lobste.rs/~alice/stories.rss',
    'user',
    { username: 'alice', scheme: 'https', host: 'lobste.rs' },
  ],
  ['https://lobste.rs/top/3d/rss', 'top', { period: '3d', scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/top/rss', 'top', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/top.rss', 'top', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/newest.rss', 'newest', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/comments.rss', 'comments', { scheme: 'https', host: 'lobste.rs' }],
  ['https://lobste.rs/rss', 'home', { scheme: 'https', host: 'lobste.rs' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://lobste.rs/T/programming',
    'tag',
    { host: 'lobste.rs', tags: 'programming', scheme: 'https' },
  ],
  [
    'https://lobste.rs/Domains/example.com',
    'domain',
    { host: 'lobste.rs', domain: 'example.com', scheme: 'https' },
  ],
  ['https://lobste.rs/newest/', 'newest', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/Newest', 'newest', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/comments/', 'comments', { host: 'lobste.rs', scheme: 'https' }],
  ['https://lobste.rs/Comments', 'comments', { host: 'lobste.rs', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/~user',
  'https://example.com/lobsters',
  'https://example.com/',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://lobste.rs/top/1y.rss', 'https://lobste.rs/top/1y'],
  ['https://lobste.rs/top/1y/rss', 'https://lobste.rs/top/1y'],
  ['https://lobste.rs/top.rss', 'https://lobste.rs/top'],
  ['https://lobste.rs/~alice/stories.rss', 'https://lobste.rs/~alice'],
  ['https://lobste.rs/top/rss', 'https://lobste.rs/top'],
  ['https://lobste.rs/comments.rss?token=abc123', 'https://lobste.rs/comments'],
  ['https://lobste.rs/t/web.rss?token=abc123', 'https://lobste.rs/t/web'],
]

describe('lobsters', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(lobsters, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(lobsters, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(lobsters.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://lobste.rs/T/programming'
    const page = lobsters.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(lobsters, [value, key, params], true)
    })
  })
})
