import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pixelfed } from './pixelfed.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/users/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/alice-x',
    'user',
    { username: 'alice-x', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/bob.photo',
    'user',
    { username: 'bob.photo', scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Users/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/@alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/alice/',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/p/12345',
  'https://example.com/p/alice/123',
  'https://example.com/',
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.com/users/alice.atom',
    'user',
    {
      username: 'alice',
      scheme: 'https',
      host: 'example.com',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/users/alice.atom', 'https://example.com/users/alice'],
]

describe('pixelfed', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(pixelfed, [value, key, params], false, { isAnyHost: true })
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(pixelfed.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Users/alice'
    const options = { base: [] }
    const page = pixelfed.readUrl(value, options)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(pixelfed, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(pixelfed.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(pixelfed, [value, key, params], true, { base: [] })
      },
    )
  })
})
