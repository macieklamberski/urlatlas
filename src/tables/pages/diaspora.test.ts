import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { diaspora } from './diaspora.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.org/u/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/u/alice.atom',
    'user',
    { username: 'alice.atom', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice',
    'public',
    { username: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice.atom',
    'public',
    { username: 'alice', format: 'atom', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice.atom.atom',
    'public',
    { username: 'alice.atom', format: 'atom', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/public/alice.123',
    'public',
    { username: 'alice', format: '123', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/people/a6d160218ed02ee7',
    'people',
    { username: 'a6d160218ed02ee7', scheme: 'https', host: 'example.org' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.org/U/alice',
    'user',
    { username: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/People/a6d160218ed02ee7',
    'people',
    { username: 'a6d160218ed02ee7', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.org/stream', 'https://example.org/']

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/public/alice.atom', 'https://example.org/public/alice'],
  ['https://example.org/people/abc123.atom', 'https://example.org/people/abc123'],
]

describe('diaspora', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(diaspora.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(diaspora, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(diaspora.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/U/alice'
    const options = { isAnyHost: true }
    const page = diaspora.readUrl(value, options)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(diaspora, [value, key, params], true, { isAnyHost: true })
    })
  })
})
