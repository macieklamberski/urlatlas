import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pagecord } from './pagecord.js'

const pageCases: Array<PageCase> = [
  ['https://example.pagecord.com/', 'blog', { host: 'example.pagecord.com', scheme: 'https' }],
  [
    'https://example.pagecord.com/?tag=photography',
    'tag',
    { host: 'example.pagecord.com', tag: 'photography', scheme: 'https' },
  ],
  ['https://alice.pagecord.com', 'blog', { host: 'alice.pagecord.com', scheme: 'https' }],
  [
    'https://alice.pagecord.com/some-post-slug',
    'blog',
    { host: 'alice.pagecord.com', scheme: 'https' },
  ],
  [
    'https://alice.pagecord.com/?tag=photography',
    'tag',
    { host: 'alice.pagecord.com', tag: 'photography', scheme: 'https' },
  ],
  [
    'http://alice.pagecord.com/some-post-slug',
    'blog',
    { host: 'alice.pagecord.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.pagecord.com/',
  'https://blog.example.pagecord.com/',
  'https://example.com/',
  'https://blog.example.pagecord.com',
  'https://pagecord.com',
  'https://www.pagecord.com',
  'https://example.com',
]

describe('pagecord', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(pagecord, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(pagecord.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.pagecord.com/?Tag=photography'
    const page = pagecord.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })
})
