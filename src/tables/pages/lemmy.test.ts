import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { lemmy } from './lemmy.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/c/technology?sort=TopDay&limit=20',
    'community',
    { scheme: 'https', host: 'example.com', community: 'technology', sort: 'TopDay', limit: '20' },
  ],
  [
    'https://example.com/c/programming?sort=Controversial',
    'community',
    { scheme: 'https', host: 'example.com', community: 'programming', sort: 'Controversial' },
  ],
  [
    'https://example.com/c/technology@example.org',
    'community',
    { scheme: 'https', host: 'example.com', community: 'technology@example.org' },
  ],
  [
    'https://example.com/u/alice/',
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice' },
  ],
  [
    'https://example.com/u/alice?sort=New',
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice', sort: 'New' },
  ],
  ['https://example.com/?sort=Hot', 'home', { scheme: 'https', host: 'example.com', sort: 'Hot' }],
  ['https://example.com/post/123', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/c', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/feeds/c/programming.xml',
    'community',
    { scheme: 'https', host: 'example.com', community: 'programming' },
  ],
  [
    'https://example.com/feeds/c/programming.xml?sort=TopWeek',
    'community',
    { scheme: 'https', host: 'example.com', community: 'programming', sort: 'TopWeek' },
  ],
  [
    'https://example.com/feeds/u/alice.xml',
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice' },
  ],
  [
    'https://example.com/c/news%40lemmy.example.org',
    'community',
    { scheme: 'https', host: 'example.com', community: 'news@lemmy.example.org' },
  ],
  [
    'https://example.com/c/programming/hot',
    'community',
    { scheme: 'https', host: 'example.com', community: 'programming' },
  ],
  [
    'https://example.com/u/alice/posts',
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/c/technology', 'not-a-url']

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/feeds/c/news.xml?sort=Hot', 'https://example.org/c/news?sort=Hot'],
  ['https://example.org/feeds/u/alice.xml', 'https://example.org/u/alice'],
]

describe('lemmy', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expect(lemmy.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/C/programming'
    const options = { base: [] }
    const page = lemmy.readUrl(value, options)

    expect(page?.key).toBe('community')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(lemmy, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s, which names no platform', (value) => {
    expect(lemmy.readUrl(value)).toBeUndefined()
  })
})
