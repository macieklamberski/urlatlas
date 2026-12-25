import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { hackernews } from './hackernews.js'

const pageCases: Array<PageCase> = [
  ['https://news.ycombinator.com/show', 'show', {}],
  ['https://news.ycombinator.com/item?id=1', 'home', {}],
  ['https://news.ycombinator.com', 'home', {}],
  ['https://news.ycombinator.com/news', 'home', {}],
  ['https://news.ycombinator.com/item?id=12345', 'home', {}],
  ['https://news.ycombinator.com/shownew', 'show', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://news.ycombinator.com/show/', 'show', {}],
  ['https://news.ycombinator.com/shownew/', 'show', {}],
  ['https://news.ycombinator.com/Show', 'show', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://ycombinator.com',
  'https://example.com',
]

describe('hackernews', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(hackernews, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hackernews.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://news.ycombinator.com/Show'
    const page = hackernews.readUrl(value)

    expect(page?.key).toBe('show')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(hackernews, [value, key, params], true)
    })
  })
})
