import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { devto } from './devto.js'

const pageCases: Array<PageCase> = [
  ['https://dev.to/some_user', 'profile', { owner: 'some_user' }],
  ['https://dev.to/alice/', 'profile', { owner: 'alice' }],
  ['https://dev.to/Alice', 'profile', { owner: 'Alice' }],
  ['https://dev.to/t/javascript', 'tag', { tag: 'javascript' }],
  ['https://dev.to/alice/some-article-1n45', 'profile', { owner: 'alice' }],
  ['https://dev.to/gde/production-rag-5g3', 'profile', { owner: 'gde' }],
  ['https://dev.to/bob-codes', 'profile', { owner: 'bob-codes' }],
  ['https://dev.to/', 'home', {}],
  ['https://dev.to/thepracticaldev', 'profile', { owner: 'thepracticaldev' }],
  ['https://dev.to/latest', 'latest', {}],
  ['https://dev.to/tag/javascript', 'tag', { tag: 'javascript' }],
  ['https://dev.to/feed', 'home', {}],
  ['https://dev.to/rss', 'home', {}],
  ['https://dev.to/feed.rss', 'home', {}],
  ['https://dev.to/feed/latest', 'latest', {}],
  ['https://dev.to/feed/latest.rss', 'latest', {}],
  ['https://dev.to/feed/tag/javascript', 'tag', { tag: 'javascript' }],
  ['https://dev.to/feed/tag/javascript.rss', 'tag', { tag: 'javascript' }],
  ['https://dev.to/feed/carol', 'profile', { owner: 'carol' }],
  ['https://dev.to/feed/carol.rss', 'profile', { owner: 'carol' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.dev.to/alice', 'profile', { owner: 'alice' }],
  ['https://dev.to/T/javascript', 'tag', { tag: 'javascript' }],
  ['https://dev.to/Latest/', 'latest', {}],
  ['https://dev.to/Latest', 'latest', {}],
  ['https://dev.to/latest/', 'latest', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/alice',
  'https://example.com/thepracticaldev',
]

describe('devto', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(devto, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(devto.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://dev.to/T/javascript'
    const page = devto.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(devto, [value, key, params], true)
    })
  })
})
