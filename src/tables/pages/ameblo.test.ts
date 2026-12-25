import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ameblo } from './ameblo.js'

const pageCases: Array<PageCase> = [
  [
    'https://ameblo.jp/shibuya',
    'blog',
    { host: 'ameblo.jp', username: 'shibuya', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/shibuya/entry-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'shibuya', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/s/embed/reblog-card/alice/entry-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'alice', entry: '12345678901', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/p/embed/alice/image-12345678901-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'alice', image: '12345678901-12345678901', scheme: 'https' },
  ],
  [
    'https://www.ameblo.jp/shibuya',
    'blog',
    { host: 'www.ameblo.jp', username: 'shibuya', scheme: 'https' },
  ],
  [
    'https://ameblo.jp/Shibuya',
    'blog',
    { host: 'ameblo.jp', username: 'Shibuya', scheme: 'https' },
  ],
  ['http://ameblo.jp/shibuya', 'blog', { host: 'ameblo.jp', username: 'shibuya', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://ameblo.jp/P/Embed/alice/Image-12345678901-12345678901.html',
    'blog',
    { host: 'ameblo.jp', username: 'alice', image: '12345678901-12345678901', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://ameblo.jp',
  'https://ameblo.jp/',
  'https://example.com/shibuya/',
  'https://example.com',
]

describe('ameblo', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ameblo, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(ameblo.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://ameblo.jp/S/embed/reblog-card/alice/entry-12345678901.html'
    const page = ameblo.readUrl(value)

    expect(page?.key).toBe('blog')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ameblo, [value, key, params], true)
    })
  })
})
