import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { dokuwiki } from './dokuwiki.js'

const startPageCases: Array<PageCase> = [
  ['https://example.com/', 'start', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/wiki/', 'start', { scheme: 'https', host: 'example.com', base: ['wiki'] }],
  [
    'http://example.com/docs/wiki/',
    'start',
    { scheme: 'http', host: 'example.com', base: ['docs', 'wiki'] },
  ],
  ['https://example.com/feed.php', 'start', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/wiki/feed.php?ns=manual',
    'start',
    { base: ['wiki'], scheme: 'https', host: 'example.com' },
  ],
]

describe('dokuwiki', () => {
  it.each(startPageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(dokuwiki, [value, key, params], false, { isAnyHost: true })
  })

  it('should drop the login of a feed from its page', () => {
    const value = 'https://example.com/wiki/feed.php?ns=manual&u=alice&p=secret'
    const expected = 'https://example.com/wiki/'

    expect(dokuwiki.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should return undefined for a start link without any host', () => {
    const value = 'https://example.com/wiki/'

    expect(dokuwiki.readUrl(value)).toBeUndefined()
  })
})
