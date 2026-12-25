import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { v2ex } from './v2ex.js'

const pageCases: Array<PageCase> = [
  ['https://www.v2ex.com/go/Python', 'node', { node: 'Python' }],
  ['https://www.v2ex.com/member/Alice', 'member', { username: 'Alice' }],
  ['https://www.v2ex.com/?tab=tech', 'tab', { tab: 'tech' }],
  ['https://www.v2ex.com/', 'home', {}],
  ['https://www.v2ex.com/t/123456', 'home', {}],
  ['https://www.v2ex.com/go/programmer', 'node', { node: 'programmer' }],
  ['https://www.v2ex.com/member/alice', 'member', { username: 'alice' }],
  ['https://www.v2ex.com/?tab=TECH', 'tab', { tab: 'TECH' }],
  ['https://www.v2ex.com/t/12345?tab=tech', 'tab', { tab: 'tech' }],
  ['https://www.v2ex.com/?tab=tech%2Fnews', 'tab', { tab: 'tech/news' }],
  ['https://www.v2ex.com/?tab=..%5C..%5Cmember%5Cfoo', 'tab', { tab: '..\\..\\member\\foo' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://v2ex.com/', 'home', {}],
  ['https://www.v2ex.com/Member/alice', 'member', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/go/python',
  'https://example.com',
  'https://example.com/',
]

describe('v2ex', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.v2ex.com/Go/programmer'
    const expected = 'node'
    const page = v2ex.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(v2ex, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(v2ex.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(v2ex, [value, key, params], true)
    })
  })
})
