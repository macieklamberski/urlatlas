import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { microblog } from './microblog.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.micro.blog',
    'blog',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/2026/09/24/hello.html',
    'blog',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/categories/Tech/',
    'category',
    { username: 'example', domain: 'micro.blog', category: 'Tech', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/archive/',
    'archive',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/photos',
    'photos',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/replies/',
    'blog',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://alice.micro.blog/',
    'blog',
    { username: 'alice', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/categories/test',
    'category',
    { username: 'example', domain: 'micro.blog', category: 'test', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/categories/Tech',
    'category',
    { username: 'example', domain: 'micro.blog', category: 'Tech', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/archive',
    'archive',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/archive_months.css',
    'blog',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/replies',
    'blog',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/2024/01/01/some-post',
    'blog',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  ['http://alice.micro.blog/', 'blog', { username: 'alice', domain: 'micro.blog', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.micro.blog/Categories/test',
    'category',
    { username: 'example', domain: 'micro.blog', category: 'test', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/Archive',
    'archive',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
  [
    'https://example.micro.blog/Photos',
    'photos',
    { username: 'example', domain: 'micro.blog', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://micro.blog/example',
  'https://www.micro.blog',
  'https://blog.example.micro.blog',
  'https://example.notmicro.blog',
  'https://example.com',
  'https://micro.blog/alice',
  'https://example.com/',
]

describe('microblog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(microblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(microblog.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.micro.blog/Photos'
    const page = microblog.readUrl(value)

    expect(page?.key).toBe('photos')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(microblog, [value, key, params], true)
    })
  })
})
