import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { snac } from './snac.js'

const anyHostPageCases: Array<PageCase> = [
  ['https://example.org/alice', 'user', { user: 'alice', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/snac/alice',
    'user',
    { user: 'alice', scheme: 'https', host: 'example.org', base: ['snac'] },
  ],
  [
    'https://example.org/social/alice/p/1790085034.546035',
    'post',
    {
      user: 'alice',
      postId: '1790085034.546035',
      scheme: 'https',
      host: 'example.org',
      base: ['social'],
    },
  ],
  [
    'https://example.org/alice/h/2026-05.html',
    'history',
    { user: 'alice', month: '2026-05.html', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/alice.rss',
    'user',
    { user: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/snac/alice.rss',
    'user',
    { user: 'alice', scheme: 'https', host: 'example.org', base: ['snac'] },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/social/alice/P/1790085034.546035',
    'post',
    {
      user: 'alice',
      postId: '1790085034.546035',
      scheme: 'https',
      host: 'example.org',
      base: ['social'],
    },
  ],
  [
    'https://example.org/snac/alice/',
    'user',
    { user: 'alice', scheme: 'https', host: 'example.org', base: ['snac'] },
  ],
]

const refusedPageValues: Array<string> = ['https://example.org/', 'web+snac://example.org/alice']

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/alice.rss', 'https://example.org/alice'],
  ['https://example.org/snac/alice.rss', 'https://example.org/snac/alice'],
]

describe('snac', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(snac.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(snac, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(snac.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/social/alice/P/1790085034.546035'
    const options = { isAnyHost: true }
    const page = snac.readUrl(value, options)

    expect(page?.key).toBe('post')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(snac, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
