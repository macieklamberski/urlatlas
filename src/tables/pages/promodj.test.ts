import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { promodj } from './promodj.js'

const pageCases: Array<PageCase> = [
  ['https://promodj.com/someartist', 'profile', { username: 'someartist' }],
  [
    'https://promodj.com/someartist/mixes/1234567/Summer_Mix',
    'profile',
    { username: 'someartist' },
  ],
  ['https://promodj.com/dj.someartist', 'profile', { username: 'dj.someartist' }],
  ['https://promodj.com/SomeArtist', 'profile', { username: 'SomeArtist' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.promodj.com/someartist', 'profile', { username: 'someartist' }],
]

const refusedPageValues: Array<string> = [
  'https://promodj.com/',
  'https://example.com/someartist',
  'https://example.com/',
]

describe('promodj', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(promodj, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(promodj.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(promodj, [value, key, params], true)
    })
  })
})
