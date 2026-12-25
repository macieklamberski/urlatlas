import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { dreamwidth } from './dreamwidth.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.dreamwidth.org/',
    'journal',
    { host: 'example.dreamwidth.org', scheme: 'https' },
  ],
  [
    'https://www.dreamwidth.org/users/alice/tag/books',
    'journal',
    { username: 'alice', tag: 'books' },
  ],
  [
    'https://example.dreamwidth.org/tag/books',
    'journal',
    { host: 'example.dreamwidth.org', tag: 'books', scheme: 'https' },
  ],
  ['https://www.dreamwidth.org/users/some_user', 'journal', { username: 'some_user' }],
  ['https://alice.dreamwidth.org', 'journal', { host: 'alice.dreamwidth.org', scheme: 'https' }],
  ['https://www.dreamwidth.org/users/carol_jones', 'journal', { username: 'carol_jones' }],
  ['https://www.dreamwidth.org/~carol-jones', 'journal', { username: 'carol-jones' }],
  ['https://www.dreamwidth.org/~carol@alice', 'journal', { username: 'carol@alice' }],
  ['https://www.dreamwidth.org/~www', 'journal', { username: 'www' }],
  ['http://alice.dreamwidth.org', 'journal', { host: 'alice.dreamwidth.org', scheme: 'http' }],
  [
    'https://alice.dreamwidth.org/123456.html',
    'journal',
    { host: 'alice.dreamwidth.org', scheme: 'https' },
  ],
  [
    'https://bob.dreamwidth.org/tag/ghc09',
    'journal',
    { host: 'bob.dreamwidth.org', tag: 'ghc09', scheme: 'https' },
  ],
  [
    'https://bob.dreamwidth.org/tag/caf%C3%A9',
    'journal',
    { host: 'bob.dreamwidth.org', tag: 'café', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://dreamwidth.org/users/some_user', 'journal', { username: 'some_user' }],
  ['https://dreamwidth.org/users/carol_jones', 'journal', { username: 'carol_jones' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.dreamwidth.org',
  'https://www.dreamwidth.org/',
  'https://www.dreamwidth.org/users/robots.txt',
  'https://example.com/',
  'https://blog.example.dreamwidth.org',
  'https://www.dreamwidth.org',
  'https://dreamwidth.org',
  'https://example.com',
  'https://www.dreamwidth.org/~..',
  'https://www.dreamwidth.org/random',
  'not-a-url',
]

describe('dreamwidth', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.dreamwidth.org/Users/carol_jones'
    const expected = 'journal'
    const page = dreamwidth.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(dreamwidth, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(dreamwidth.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(dreamwidth, [value, key, params], true)
    })
  })
})
