import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { isProgrammer } from './isProgrammer.js'

const pageCases: Array<PageCase> = [
  [
    'http://alice.is-programmer.com/',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/categories/1234/posts',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://Alice.is-programmer.com/',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/posts/12345.html',
    'post',
    { blog: 'alice', domain: 'is-programmer.com', postId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/posts/12345',
    'post',
    { blog: 'alice', domain: 'is-programmer.com', postId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/posts/latest',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'https://alice.is-programmer.com/',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'https' },
  ],
  [
    'http://dave.is-programmer.com/?format=rss',
    'blog',
    { blog: 'dave', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://joe.is-programmer.com/posts/17753.rss',
    'blog',
    { blog: 'joe', domain: 'is-programmer.com', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = []

const refusedPageValues: Array<string> = [
  'http://www.alice.is-programmer.com/',
  'http://www.is-programmer.com/',
  'http://is-programmer.com/',
  'http://alice.example.com/',
  'http://example.com/',
]

describe('isProgrammer', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(isProgrammer, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(isProgrammer.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'http://alice.is-programmer.com/Posts/12345.html'
    const page = isProgrammer.readUrl(value)

    expect(page?.key).toBe('post')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(isProgrammer, [value, key, params], true)
    })
  })
})
