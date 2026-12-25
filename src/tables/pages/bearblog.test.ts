import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { bearblog } from './bearblog.js'

const pageCases: Array<PageCase> = [
  ['https://bearblog.dev/', 'discover', {}],
  ['https://bob.bearblog.dev/', 'blog', { blog: 'bob', domain: 'bearblog.dev', scheme: 'https' }],
  [
    'https://bob.bearblog.dev/blog/?q=python',
    'blog',
    { blog: 'bob', domain: 'bearblog.dev', tag: 'python', scheme: 'https' },
  ],
  [
    'https://alice.bearblog.dev',
    'blog',
    { blog: 'alice', domain: 'bearblog.dev', scheme: 'https' },
  ],
  ['https://bearblog.dev', 'discover', {}],
  ['http://alice.bearblog.dev/', 'blog', { blog: 'alice', domain: 'bearblog.dev', scheme: 'http' }],
  [
    'https://alice.bearblog.dev/some-article-slug',
    'blog',
    { blog: 'alice', domain: 'bearblog.dev', scheme: 'https' },
  ],
  [
    'https://alice.bearblog.dev/blog/?q=tips',
    'blog',
    { blog: 'alice', domain: 'bearblog.dev', tag: 'tips', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [['https://www.bearblog.dev', 'discover', {}]]

const refusedPageValues: Array<string> = [
  'https://www.alice.bearblog.dev',
  'https://example.com/',
  'https://blog.example.bearblog.dev',
  'https://example.com',
]

describe('bearblog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(bearblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bearblog.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://bob.bearblog.dev/blog/?Q=python'
    const page = bearblog.readUrl(value)

    expect(page?.key).toBe('blog')
    expect(page?.values).toEqual({
      blog: 'bob',
      domain: 'bearblog.dev',
      tag: 'python',
      scheme: 'https',
    })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(bearblog, [value, key, params], true)
    })
  })
})
