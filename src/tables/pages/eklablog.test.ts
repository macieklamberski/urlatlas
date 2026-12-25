import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { eklablog } from './eklablog.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice.eklablog.com/',
    'blog',
    { blog: 'alice', domain: 'eklablog.com', scheme: 'https' },
  ],
  [
    'https://alice.eklablog.com/critique-en-serie-a129920826',
    'blog',
    {
      blog: 'alice',
      domain: 'eklablog.com',
      scheme: 'https',
    },
  ],
  ['http://alice.eklablog.com/', 'blog', { blog: 'alice', domain: 'eklablog.com', scheme: 'http' }],
  [
    'https://alice.shonenblog.com/',
    'blog',
    { blog: 'alice', domain: 'shonenblog.com', scheme: 'https' },
  ],
  ['https://eklablog.com/', 'platform', { host: 'eklablog.com', scheme: 'https' }],
  ['https://www.eklablog.com/', 'platform', { host: 'www.eklablog.com', scheme: 'https' }],
  ['https://www.shonenblog.com/', 'platform', { host: 'www.shonenblog.com', scheme: 'https' }],
  ['https://connect.eklablog.com/fr/login', 'connect', { scheme: 'https' }],
  ['https://connect.eklablog.com/ping/123456/isConnected', 'connect', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['https://alice.kazeo.com/', 'https://example.com/']

describe('eklablog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(eklablog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(eklablog.readUrl(value)).toBeUndefined()
  })
})
