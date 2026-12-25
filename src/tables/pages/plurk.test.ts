import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead, expectSchemeRead } from '../../platforms/cases.js'
import { plurk } from './plurk.js'

const pageCases: Array<PageCase> = [['https://plurk.com/alice/', 'user', { username: 'alice' }]]

const edgePageCases: Array<PageCase> = [
  ['https://www.plurk.com/p/abc123', 'post', { postId: 'abc123' }],
  ['https://www.plurk.com/m/p/abc123', 'post', { postId: 'abc123' }],
  ['https://www.plurk.com/P/abc123/', 'post', { postId: 'abc123' }],
  ['https://www.plurk.com/alice', 'user', { username: 'alice' }],
  ['https://www.plurk.com/caf%C3%A9', 'user', { username: 'café' }],
  ['https://www.plurk.com/u/alice', 'user', { username: 'alice' }],
  ['https://www.plurk.com/m/u/alice', 'user', { username: 'alice' }],
  ['https://www.plurk.com/m/alice/friends', 'user', { username: 'alice' }],
  ['https://www.plurk.com/p', 'app', {}],
  ['https://www.plurk.com/m/', 'app', {}],
  ['https://www.plurk.com/p/', 'app', {}],
  ['https://www.plurk.com/u/', 'app', {}],
  ['https://www.plurk.com/u', 'app', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.plurk.com/',
  'https://www.plurk.com/robots.txt',
  'https://example.com/alice',
]

const feedPageCases: Array<PageCase> = [
  ['https://plurk.com/p/3j6p8yayds.xml', 'post', { postId: '3j6p8yayds', scheme: 'https' }],
  ['https://plurk.com/alice.xml', 'user', { username: 'alice', scheme: 'https' }],
  ['https://plurk.com/user/alice.xml', 'user', { username: 'alice', scheme: 'https' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://plurk.com/p/3j6p8yayds.xml', 'https://plurk.com/p/3j6p8yayds'],
  ['https://plurk.com/alice.xml', 'https://plurk.com/alice'],
  ['https://plurk.com/user/alice.xml', 'https://plurk.com/u/alice'],
]

describe('plurk', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(plurk, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(plurk, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(plurk, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(plurk.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.plurk.com/P/abc123'
    const page = plurk.readUrl(value)

    expect(page?.key).toBe('post')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(plurk, [value, key, params], true)
    })
  })
})
