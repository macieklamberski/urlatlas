import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { goodreads } from './goodreads.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.goodreads.com/user/show/12345-alice',
    'user',
    { userId: '12345', slug: 'alice', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://goodreads.com/user/show/12345',
    'user',
    { userId: '12345', scheme: 'https', host: 'goodreads.com' },
  ],
  [
    'https://www.goodreads.com/user/show/12345-alice-b/friends',
    'user',
    { userId: '12345', slug: 'alice-b', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://www.goodreads.com/review/list/12345-alice',
    'reviews',
    { userId: '12345', slug: 'alice', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://www.goodreads.com/review/list/12345-alice?shelf=read&page=2',
    'reviews',
    { userId: '12345', slug: 'alice', shelf: 'read', scheme: 'https', host: 'www.goodreads.com' },
  ],
  [
    'https://www.goodreads.com/review/list/12345?shelf=to-read',
    'reviews',
    { userId: '12345', shelf: 'to-read', scheme: 'https', host: 'www.goodreads.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.goodreads.com/',
  'https://www.goodreads.com/user/show/alice',
  'https://www.goodreads.com/book/show/12345-a-book',
  'https://example.com/user/show/12345-alice',
]

describe('goodreads', () => {
  it('should drop a private key from the main URL of a page', () => {
    const value = 'https://www.goodreads.com/user/show/123?key=abc123'
    const expected = 'https://www.goodreads.com/user/show/123'

    expect(goodreads.getMainUrl(value)).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(goodreads, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(goodreads.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.goodreads.com/User/show/12345-alice'
    const page = goodreads.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })
})
