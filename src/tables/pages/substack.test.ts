import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { substack } from './substack.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.substack.com/p/post',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  ['https://substack.com/@example', 'profile', { username: 'example' }],
  ['https://substack.com/@a', 'profile', { username: 'a' }],
  [
    'https://alicewrites.substack.com/p/first-post',
    'newsletter',
    { host: 'alicewrites.substack.com', scheme: 'https' },
  ],
  [
    'https://alicewrites.substack.com',
    'newsletter',
    { host: 'alicewrites.substack.com', scheme: 'https' },
  ],
  ['https://substack.com/@alice', 'profile', { username: 'alice' }],
  ['https://alice.substack.com', 'newsletter', { host: 'alice.substack.com', scheme: 'https' }],
  ['https://example.substack.com', 'newsletter', { host: 'example.substack.com', scheme: 'https' }],
  ['https://assets.substack.com', 'newsletter', { host: 'assets.substack.com', scheme: 'https' }],
  ['https://substack.com/@bob', 'profile', { username: 'bob' }],
  ['https://substack.com/@user-name', 'profile', { username: 'user-name' }],
  [
    'https://example.substack.com/p/some-article',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  [
    'https://example.substack.com/s/mutual-aid',
    'section',
    { host: 'example.substack.com', slug: 'mutual-aid', scheme: 'https' },
  ],
  ['https://substack.com/@bob/recommendations', 'profile', { username: 'bob' }],
  [
    'https://example.substack.com/podcast',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  [
    'https://example.substack.com/s/episodes',
    'section',
    { host: 'example.substack.com', slug: 'episodes', scheme: 'https' },
  ],
  [
    'https://example.substack.com/',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  [
    'https://example.substack.com/feed.xml',
    'newsletter',
    { host: 'example.substack.com', scheme: 'https' },
  ],
  ['https://open.substack.com/pub/alice', 'newsletter', { username: 'alice', scheme: 'https' }],
  [
    'https://open.substack.com/pub/alice/p/post-slug',
    'newsletter',
    { username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://substack.com/@carol.old',
  'https://substack.com/home',
  'https://api.substack.com/feed/podcast/12345.rss',
  'https://example.com/@example',
  'https://newsletter.example.com',
  'https://example.com/@alice',
  'https://blog.example.substack.com',
  'https://substack.com',
  'https://www.substack.com',
  'https://example.com',
  'https://api.substack.com/p/post',
  'https://api.substack.com/feed',
  'https://open.substack.com/feed',
  'http://api.substack.com/feed/podcast/12345.rss',
  'not-a-url',
  'https://open.substack.com/pub/',
  'https://open.substack.com/users/1-alice',
]

describe('substack', () => {
  it('should build the page of a newsletter on its own host', () => {
    const value = {
      scheme: 'https',
      host: 'alice.substack.com',
    }
    const expected = 'https://alice.substack.com'

    expect(substack.buildUrl('newsletter', value)).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(substack, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(substack.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.substack.com/S/mutual-aid'
    const page = substack.readUrl(value)

    expect(page?.key).toBe('section')
    expect(page?.isLenientMatch).toBe(true)
  })
})
