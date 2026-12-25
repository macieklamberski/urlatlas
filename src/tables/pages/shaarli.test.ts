import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { shaarli } from './shaarli.js'

const anyHostPageCases: Array<PageCase> = [
  ['https://example.org/', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/links/', 'site', { scheme: 'https', host: 'example.org', base: ['links'] }],
  [
    'https://example.org/links/shaare/abc123',
    'site',
    { hash: 'abc123', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/shaare/N2mbHQ',
    'site',
    { hash: 'N2mbHQ', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/tags/cloud', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/tags/list', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/picture-wall', 'site', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/links/daily',
    'site',
    { scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/links/?searchtags=web',
    'site',
    { searchtags: 'web', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/links/index.PHP?searchtags=web',
    'site',
    { script: 'index.PHP', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  ['https://example.org/links', 'site', { scheme: 'https', host: 'example.org', base: ['links'] }],
  ['https://example.org/feed/rss', 'site', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/links/feed/atom',
    'site',
    { base: ['links'], scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/links/daily-rss',
    'site',
    { base: ['links'], scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/links/?do=rss',
    'site',
    { base: ['links'], scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/links/index.php/feed/atom',
    'site',
    { script: 'index.php', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/index.php/daily',
    'site',
    { script: 'index.php', scheme: 'https', host: 'example.org' },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/links/feed/rss', 'https://example.org/links/'],
  ['https://example.org/links/feed/atom', 'https://example.org/links/'],
  ['https://example.org/links/daily-rss', 'https://example.org/links/daily'],
]

describe('shaarli', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(shaarli.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should build the page of an install from a feed URL routed through its script', () => {
    const value = 'https://example.org/links/index.php/feed/atom'
    const values = shaarli.readUrl(value, { isAnyHost: true })?.values
    const expected = 'https://example.org/links'

    expect(shaarli.buildUrl('site', values)).toBe(expected)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(shaarli, [value, key, params], false, { isAnyHost: true })
  })
})
