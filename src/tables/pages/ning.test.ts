import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ning } from './ning.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.ning.com/forum/topics/tour-and-travel',
    'topic',
    { topic: 'tour-and-travel', scheme: 'https', host: 'example.ning.com' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/topics/best-trails',
    'topic',
    { group: 'hikers', topic: 'best-trails', scheme: 'https', host: 'example.ning.com' },
  ],
  [
    'https://example.ning.com/group/hikers',
    'group',
    { group: 'hikers', scheme: 'https', host: 'example.ning.com' },
  ],
  [
    'https://example.ning.com/group/hikers/page/about',
    'group',
    { group: 'hikers', scheme: 'https', host: 'example.ning.com' },
  ],
  ['https://example.ning.com/', 'home', { scheme: 'https', host: 'example.ning.com' }],
  ['https://example.com/profiles/blogs/a-post', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/forum/topics/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/forum/topics/a/b', 'home', { scheme: 'https', host: 'example.com' }],
]

describe('ning', () => {
  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(ning, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.ning.com/Forum/topics/tour-and-travel'
    const page = ning.readUrl(value)

    expect(page?.key).toBe('topic')
    expect(page?.isLenientMatch).toBe(true)
  })
})
