import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { lichess } from './lichess.js'

const pageCases: Array<PageCase> = [
  ['https://lichess.org/@/alice/blog', 'blog', { username: 'alice' }],
  ['https://lichess.org/@/Alice/blog', 'blog', { username: 'Alice' }],
  ['https://lichess.org/@/alice', 'blog', { username: 'alice' }],
  ['https://lichess.org/@/Al-I_Ce', 'blog', { username: 'Al-I_Ce' }],
  ['https://lichess.org/@/alice/blog.atom', 'blog', { username: 'alice' }],
  ['https://lichess.org/@/alice/all', 'blog', { username: 'alice' }],
  ['https://lichess.org/@/alice/blog/how-to-report-a-bug/otcAwtvA', 'blog', { username: 'alice' }],
  ['https://lichess.org/blog/community', 'community', {}],
  ['https://lichess.org/blog/community?filter=best', 'community', {}],
  ['https://lichess.org/fr/blog/community', 'community', { language: 'fr' }],
  ['https://lichess.org/FR/blog/community', 'community', { language: 'FR' }],
  ['https://lichess.org/blog/topic/Chess', 'topic', { topic: 'Chess' }],
  ['https://lichess.org/blog', 'officialBlog', {}],
  [
    'https://lichess.org/blog/W3WeMyQAACQAdfAL/7-piece-syzygy-tablebases',
    'officialBlog',
    { id: 'W3WeMyQAACQAdfAL', slug: '7-piece-syzygy-tablebases' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://lichess.org/@/alice/', 'blog', { username: 'alice' }],
  ['https://lichess.org/blog/community/', 'community', {}],
  ['https://lichess.org/Blog/', 'officialBlog', {}],
]

const refusedPageValues: Array<string> = [
  'https://lichess.org/',
  'https://lichess.org/@/a.b',
  'https://lichess.org/@/a.b/blog',
  'https://lichess.org/abcd/blog/community',
  'https://lichess.org/blog/topic',
  'https://lichess.org/blog/a/b/c',
  'https://example.com/blog',
]

describe('lichess', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(lichess, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(lichess.readUrl(value)).toBeUndefined()
  })

  it('should write the page of a blog feed as the blog', () => {
    const value = 'https://lichess.org/@/alice/blog.atom'
    const expected = 'https://lichess.org/@/alice/blog'

    expect(lichess.getMainUrl(value)).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://lichess.org/@/alice/Blog'
    const page = lichess.readUrl(value)

    expect(page?.key).toBe('blog')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(lichess, [value, key, params], true)
    })
  })
})
