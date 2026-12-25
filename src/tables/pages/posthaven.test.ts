import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { posthaven } from './posthaven.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.posthaven.com/tag/travel',
    'tag',
    { host: 'example.posthaven.com', tag: 'travel', scheme: 'https' },
  ],
  ['https://example.posthaven.com/', 'blog', { host: 'example.posthaven.com', scheme: 'https' }],
  ['https://alice.posthaven.com', 'blog', { host: 'alice.posthaven.com', scheme: 'https' }],
  [
    'https://anything.posthaven.com/post',
    'blog',
    { host: 'anything.posthaven.com', scheme: 'https' },
  ],
  [
    'https://alice.posthaven.com/some-post-slug',
    'blog',
    { host: 'alice.posthaven.com', scheme: 'https' },
  ],
  ['http://alice.posthaven.com', 'blog', { host: 'alice.posthaven.com', scheme: 'http' }],
  [
    'https://alice.posthaven.com/tag/Feature%20Releases',
    'tag',
    { host: 'alice.posthaven.com', tag: 'Feature Releases', scheme: 'https' },
  ],
  [
    'https://alice.posthaven.com/tag/Feature%20Releases.atom',
    'tag',
    { host: 'alice.posthaven.com', tag: 'Feature Releases', scheme: 'https' },
  ],
  [
    'https://alice.posthaven.com/tag/NEST%20U.S.A.atom',
    'tag',
    { host: 'alice.posthaven.com', tag: 'NEST U.S.A', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/tag/travel',
  'https://posthaven.com',
  'https://www.posthaven.com',
  'https://blog.example.posthaven.com',
  'https://example.com',
  'https://example.com/',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://alice.posthaven.com/tag/travel.atom', 'https://alice.posthaven.com/tag/travel'],
]

describe('posthaven', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(posthaven, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.posthaven.com/Tag/Feature%20Releases'
    const expected = 'tag'
    const page = posthaven.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(posthaven, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(posthaven.readUrl(value)).toBeUndefined()
  })
})
