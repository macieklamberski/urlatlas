import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { arena } from './arena.js'

const pageCases: Array<PageCase> = [
  ['https://www.are.na/alice-smith', 'profile', { username: 'alice-smith' }],
  ['https://www.are.na/bob-jones/followers', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/channels', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/blocks', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/table', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/bob-jones/feed/rss', 'profile', { username: 'bob-jones' }],
  [
    'https://www.are.na/bob-jones/good-sign-offs',
    'channel',
    { username: 'bob-jones', channel: 'good-sign-offs' },
  ],
  [
    'https://www.are.na/bob-jones/good-sign-offs/table',
    'channel',
    { username: 'bob-jones', channel: 'good-sign-offs' },
  ],
  ['https://www.are.na/editorial', 'editorial', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://are.na/alice-smith', 'profile', { username: 'alice-smith' }],
  ['https://www.are.na/bob-jones/Feed/rss', 'profile', { username: 'bob-jones' }],
  ['https://www.are.na/Editorial/learning-to-float', 'editorial', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.are.na',
  'https://www.are.na/',
  'https://example.com/alice-smith',
]

describe('arena', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.are.na/bob-jones/Following'
    const page = arena.readUrl(value)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(arena, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(arena.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(arena, [value, key, params], true)
    })
  })
})
