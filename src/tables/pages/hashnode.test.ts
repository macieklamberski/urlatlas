import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { hashnode } from './hashnode.js'

const pageCases: Array<PageCase> = [
  ['https://jane.hashnode.dev/', 'blog', { host: 'jane.hashnode.dev', scheme: 'https' }],
  ['https://example.hashnode.dev', 'blog', { host: 'example.hashnode.dev', scheme: 'https' }],
  ['https://example.hashnode.com', 'blog', { host: 'example.hashnode.com', scheme: 'https' }],
  ['https://api.hashnode.dev', 'blog', { host: 'api.hashnode.dev', scheme: 'https' }],
  [
    'https://example.hashnode.dev/some-article-slug',
    'blog',
    { host: 'example.hashnode.dev', scheme: 'https' },
  ],
  [
    'http://example.hashnode.dev/some-article-slug',
    'blog',
    { host: 'example.hashnode.dev', scheme: 'http' },
  ],
  [
    'https://example.hashnode.com/rss.xml',
    'blog',
    { host: 'example.hashnode.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.hashnode.dev',
  'https://hashnode.dev',
  'https://www.hashnode.dev',
  'https://hashnode.com',
  'https://www.hashnode.com',
  'https://example.com',
]

describe('hashnode', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(hashnode, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hashnode.readUrl(value)).toBeUndefined()
  })
})
