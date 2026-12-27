import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mailArchive } from './mailArchive.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.mail-archive.com/alice@example.org/',
    'list',
    { host: 'www.mail-archive.com', list: 'alice@example.org', scheme: 'https' },
  ],
  [
    'https://www.mail-archive.com/alice@example.org/msg43000.html',
    'list',
    {
      host: 'www.mail-archive.com',
      list: 'alice@example.org',
      scheme: 'https',
    },
  ],
  [
    'https://mail-archive.com/alice@lists.example.org/info.html',
    'list',
    {
      host: 'mail-archive.com',
      list: 'alice@lists.example.org',
      scheme: 'https',
    },
  ],
  [
    'https://www.mail-archive.com/alice%40example.org/',
    'list',
    { host: 'www.mail-archive.com', list: 'alice@example.org', scheme: 'https' },
  ],
  [
    'https://www.mail-archive.com/a%20b@example.org/msg1.html',
    'list',
    { host: 'www.mail-archive.com', list: 'a b@example.org', scheme: 'https' },
  ],
  [
    'https://www.mail-archive.com/dev%2Fnull@example.org/',
    'list',
    { host: 'www.mail-archive.com', list: 'dev/null@example.org', scheme: 'https' },
  ],
  [
    'http://www.mail-archive.com/alice@example.org/msg1.html',
    'list',
    { host: 'www.mail-archive.com', list: 'alice@example.org', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.mail-archive.com/faq.html',
  'https://www.mail-archive.com/faq/',
  'https://www.mail-archive.com/search?l=alice@example.org&q=key',
  'https://www.mail-archive.com/',
  'https://example.com/alice@example.org/',
  'not-a-url',
]

describe('mailArchive', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(mailArchive, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(mailArchive.readUrl(value)).toBeUndefined()
  })

  it('should read a long run of at signs before a line break without slowing down', () => {
    const value = `https://www.mail-archive.com/${'@'.repeat(200_000)}%0A!/`
    const page = mailArchive.readUrl(value)

    expect(page?.key).toBe('list')
  })
})
