import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pika } from './pika.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.pika.page/tag/books',
    'tag',
    { host: 'example.pika.page', tag: 'books', scheme: 'https' },
  ],
  ['https://example.pika.page/posts/hello', 'blog', { host: 'example.pika.page', scheme: 'https' }],
  ['https://bob.pika.page', 'blog', { host: 'bob.pika.page', scheme: 'https' }],
  [
    'https://alice.pika.page/tag/tech',
    'tag',
    { host: 'alice.pika.page', tag: 'tech', scheme: 'https' },
  ],
  ['https://bob.pika.page/some-article-slug', 'blog', { host: 'bob.pika.page', scheme: 'https' }],
  [
    'http://alice.pika.page/tag/tech',
    'tag',
    { host: 'alice.pika.page', tag: 'tech', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.pika.page/Tag/tech',
    'tag',
    { host: 'alice.pika.page', tag: 'tech', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/tag/books',
  'https://blog.example.pika.page',
  'https://pika.page',
  'https://www.pika.page',
  'https://example.com',
  'https://example.com/',
]

describe('pika', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(pika, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(pika.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.pika.page/Tag/books'
    const page = pika.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(pika, [value, key, params], true)
    })
  })
})
