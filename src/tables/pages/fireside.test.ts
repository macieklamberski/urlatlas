import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { fireside } from './fireside.js'

const pageCases: Array<PageCase> = [
  [
    'https://myshow.fireside.fm/',
    'podcast',
    { slug: 'myshow', domain: 'fireside.fm', scheme: 'https' },
  ],
  [
    'https://alice.fireside.fm/tags/example%20tag',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', tag: 'example tag', scheme: 'https' },
  ],
  [
    'https://alice.fireside.fm',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', scheme: 'https' },
  ],
  ['http://alice.fireside.fm', 'podcast', { slug: 'alice', domain: 'fireside.fm', scheme: 'http' }],
  [
    'https://alice.fireside.fm/episodes/some-episode',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', scheme: 'https' },
  ],
  [
    'https://feeds.fireside.fm/alice/rss',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', scheme: 'https' },
  ],
  [
    'https://alice.fireside.fm/tags/interview/rss',
    'podcast',
    { slug: 'alice', domain: 'fireside.fm', tag: 'interview', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.fireside.fm/',
  'https://example.com/',
  'https://blog.example.fireside.fm',
  'https://www.fireside.fm',
  'https://fireside.fm',
  'https://example.com',
  'https://fireside.fm/',
]

describe('fireside', () => {
  it('should build the page of a tag on the host of its show', () => {
    const value = {
      slug: 'alice',
      domain: 'fireside.fm',
      tag: 'interview',
    }
    const expected = 'https://alice.fireside.fm/tags/interview'

    expect(fireside.buildUrl('podcast', value)).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(fireside, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(fireside.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.fireside.fm/Tags/example%20tag'
    const page = fireside.readUrl(value)

    expect(page?.key).toBe('podcast')
    expect(page?.isLenientMatch).toBe(true)
  })
})
