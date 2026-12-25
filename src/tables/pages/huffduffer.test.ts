import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { huffduffer } from './huffduffer.js'

const pageCases: Array<PageCase> = [
  ['https://huffduffer.com/alice', 'profile', { username: 'alice' }],
  ['https://huffduffer.com/alice/rss', 'profile', { username: 'alice' }],
  ['https://huffduffer.com/alice/12345', 'huffduff', { username: 'alice', id: '12345' }],
  ['https://huffduffer.com/alice/12345/related', 'related', { username: 'alice', id: '12345' }],
  ['https://huffduffer.com/alice/12345abc', 'profile', { username: 'alice' }],
  ['https://huffduffer.com/alice/collective', 'collective', { username: 'alice' }],
  ['https://huffduffer.com/popular', 'popular', {}],
  ['https://huffduffer.com/search?q=example+query', 'search', { query: 'example query' }],
  ['https://huffduffer.com/', 'home', {}],
  ['https://huffduffer.com/alice/123456', 'huffduff', { username: 'alice', id: '123456' }],
  ['https://huffduffer.com/search', 'search', {}],
  ['https://huffduffer.com/alicesmith', 'profile', { username: 'alicesmith' }],
  ['https://huffduffer.com/AliceSmith/12345', 'huffduff', { username: 'AliceSmith', id: '12345' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.huffduffer.com/alice', 'profile', { username: 'alice' }],
  ['http://www.huffduffer.com/alice', 'profile', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.huffduffer.com/alice',
  'https://example.com/alice',
  'https://example.com/',
]

describe('huffduffer', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(huffduffer, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(huffduffer.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://huffduffer.com/alice/12345/Related'
    const page = huffduffer.readUrl(value)

    expect(page?.key).toBe('related')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(huffduffer, [value, key, params], true)
    })
  })
})
