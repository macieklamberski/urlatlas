import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { velog } from './velog.js'

const pageCases: Array<PageCase> = [
  ['https://velog.io/@alice', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/posts', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/series', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/about', 'user', { username: 'alice' }],
  ['https://velog.io/@alice/some-post-slug', 'user', { username: 'alice' }],
  ['https://velog.io/@%EA%B9%80', 'user', { username: '김' }],
  ['https://velog.io/@%E0%A4%A', 'user', { username: '%E0%A4%A' }],
  ['https://velog.io/tags/react', 'home', {}],
  ['https://velog.io/', 'home', {}],
  ['https://velog.io', 'home', {}],
  ['https://velog.io/trending', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.velog.io/@alice', 'user', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/@alice',
  'https://example.com',
  'not-a-url',
]

describe('velog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(velog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(velog.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(velog, [value, key, params], true)
    })
  })
})
