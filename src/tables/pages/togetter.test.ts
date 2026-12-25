import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { togetter } from './togetter.js'

const pageCases: Array<PageCase> = [
  ['https://togetter.com/id/example', 'user', { username: 'example' }],
  ['https://togetter.com/recent', 'recent', {}],
  ['https://togetter.com/li/123456', 'home', {}],
  ['https://togetter.com/', 'home', {}],
  ['https://posfie.com/@example', 'user', { username: 'example' }],
  ['https://posfie.com/@example?page=2', 'user', { username: 'example' }],
  ['https://posfie.com/@example/rss', 'user', { username: 'example' }],
  ['https://togetter.com/rss/id/example', 'user', { username: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://togetter.com/Id/example', 'user', { username: 'example' }],
  ['https://www.togetter.com/id/example', 'user', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/id/example',
  'https://example.com/',
  'https://posfie.com/',
  'https://posfie.com/@example/other',
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://posfie.com/@example/rss', 'https://posfie.com/@example'],
  ['https://togetter.com/rss/id/example', 'https://posfie.com/@example'],
  ['https://togetter.com/id/example', 'https://togetter.com/id/example'],
]

describe('togetter', () => {
  it.each(pageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(togetter, [value, expected], false)
  })

  it('should build the togetter.com page of a user', () => {
    const value = { username: 'example' }
    const expected = 'https://togetter.com/id/example'

    expect(togetter.buildUrl('user', value)).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(togetter, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(togetter.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://togetter.com/Id/example'
    const page = togetter.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(togetter, [value, key, params], true)
    })
  })
})
