import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ghost } from './ghost.js'

const pageCases: Array<PageCase> = [
  [
    'https://blog.ghost.io/tag/news/',
    'tag',
    { host: 'blog.ghost.io', tag: 'news', scheme: 'https' },
  ],
  [
    'https://blog.ghost.io/author/jane/',
    'author',
    { host: 'blog.ghost.io', author: 'jane', scheme: 'https' },
  ],
  ['https://blog.ghost.io/some-post/', 'blog', { host: 'blog.ghost.io', scheme: 'https' }],
  ['https://alice.ghost.io', 'blog', { host: 'alice.ghost.io', scheme: 'https' }],
  [
    'https://alice.ghost.io/tag/getting-started',
    'tag',
    { host: 'alice.ghost.io', tag: 'getting-started', scheme: 'https' },
  ],
  [
    'https://alice.ghost.io/author/ghost',
    'author',
    { host: 'alice.ghost.io', author: 'ghost', scheme: 'https' },
  ],
  [
    'http://alice.ghost.io/tag/news/',
    'tag',
    { host: 'alice.ghost.io', tag: 'news', scheme: 'http' },
  ],
  [
    'https://alice.digitalpress.blog/',
    'blog',
    { host: 'alice.digitalpress.blog', scheme: 'https' },
  ],
  ['https://alice.ghost.io/some-article-slug', 'blog', { host: 'alice.ghost.io', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.ghost.io/Tag/getting-started',
    'tag',
    { host: 'alice.ghost.io', tag: 'getting-started', scheme: 'https' },
  ],
  [
    'https://alice.ghost.io/Author/ghost',
    'author',
    { host: 'alice.ghost.io', author: 'ghost', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.ghost.io',
  'https://ghost.io',
  'https://www.ghost.io',
  'https://example.com',
]

describe('ghost', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ghost, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ghost.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.ghost.io/Tag/getting-started'
    const page = ghost.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ghost, [value, key, params], true)
    })
  })
})
