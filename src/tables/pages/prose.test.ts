import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { prose } from './prose.js'

const pageCases: Array<PageCase> = [
  ['https://prose.sh/', 'home', {}],
  [
    'https://example.prose.sh/?tag=go',
    'tag',
    { username: 'example', domain: 'prose.sh', tag: 'go', scheme: 'https' },
  ],
  [
    'https://example.prose.sh/',
    'blog',
    { username: 'example', domain: 'prose.sh', scheme: 'https' },
  ],
  ['https://alice.prose.sh', 'blog', { username: 'alice', domain: 'prose.sh', scheme: 'https' }],
  ['https://prose.sh', 'home', {}],
  ['https://www.prose.sh', 'blog', { username: 'www', domain: 'prose.sh', scheme: 'https' }],
  [
    'https://alice.prose.sh/some-article-slug',
    'blog',
    { username: 'alice', domain: 'prose.sh', scheme: 'https' },
  ],
  [
    'https://alice.prose.sh/?tag=announcement',
    'tag',
    { username: 'alice', domain: 'prose.sh', tag: 'announcement', scheme: 'https' },
  ],
  ['http://alice.prose.sh/', 'blog', { username: 'alice', domain: 'prose.sh', scheme: 'http' }],
  ['https://www.prose.sh/', 'blog', { username: 'www', domain: 'prose.sh', scheme: 'https' }],
  [
    'https://www.prose.sh/some-article-slug',
    'blog',
    { username: 'www', domain: 'prose.sh', scheme: 'https' },
  ],
  [
    'https://alice.prose.sh/atom',
    'blog',
    { username: 'alice', domain: 'prose.sh', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.example.prose.sh/',
  'https://example.com/',
  'https://blog.example.prose.sh',
  'https://example.com',
]

describe('prose', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(prose, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(prose.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.prose.sh/?Tag=go'
    const page = prose.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })
})
