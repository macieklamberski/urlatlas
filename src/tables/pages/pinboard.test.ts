import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { pinboard } from './pinboard.js'

const pageCases: Array<PageCase> = [
  ['https://pinboard.in/u:alice/', 'user', { username: 'alice' }],
  ['https://pinboard.in/u:alice/before:123/', 'user', { username: 'alice' }],
  ['https://pinboard.in/t:js/t:css', 'tag', { tags: ['t:js', 't:css'] }],
  ['https://pinboard.in/recent', 'recent', {}],
  ['https://pinboard.in/popular/', 'popular', {}],
  ['https://pinboard.in/', 'popular', {}],
  ['https://pinboard.in/t:js/popular/', 'popular', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.pinboard.in/u:alice', 'user', { username: 'alice' }],
  ['https://pinboard.in/u:alice/t:js/', 'user-tag', { username: 'alice', tags: ['t:js'] }],
  [
    'https://pinboard.in/u:alice/t:js/t:css/',
    'user-tag',
    { username: 'alice', tags: ['t:js', 't:css'] },
  ],
  ['https://pinboard.in/u:alice/t:c%2B%2B/', 'user-tag', { username: 'alice', tags: ['t:c++'] }],
  ['https://pinboard.in/u:alice/from:twitter/', 'source', { username: 'alice', source: 'twitter' }],
  [
    'https://pinboard.in/u:alice/t:js/from:twitter/',
    'source',
    { username: 'alice', tags: ['t:js'], source: 'twitter' },
  ],
  ['https://pinboard.in/t:js/', 'tag', { tags: ['t:js'] }],
  ['https://pinboard.in/recent/', 'recent', {}],
]

const refusedPageValues: Array<string> = ['https://example.com/u:alice/']

describe('pinboard', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(pinboard, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(pinboard.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.pinboard.in/U:alice'
    const page = pinboard.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(pinboard, [value, key, params], true)
    })
  })
})
