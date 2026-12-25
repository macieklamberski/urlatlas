import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { peertube } from './peertube.js'

const pageCases: Array<PageCase> = [
  ['https://example.org/c/news', 'channel', { name: 'news', scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/c/news/videos',
    'channel',
    { name: 'news', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/c/news@example.com',
    'channel',
    { name: 'news@example.com', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/video-channels/news',
    'channel',
    { name: 'news', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/accounts/alice',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/a/alice',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/a/alice/video-channels',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/c/caf%C3%A9',
    'channel',
    { name: 'café', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/w/abc123', 'instance', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'instance', { scheme: 'https', host: 'example.org' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.org/A/alice',
    'account',
    { name: 'alice', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/C/news', 'channel', { name: 'news', scheme: 'https', host: 'example.org' }],
]

describe('peertube', () => {
  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(peertube, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/C/news'
    const options = { isAnyHost: true }
    const page = peertube.readUrl(value, options)

    expect(page?.key).toBe('channel')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(peertube, [value, key, params], true, { base: [] })
      },
    )
  })
})
