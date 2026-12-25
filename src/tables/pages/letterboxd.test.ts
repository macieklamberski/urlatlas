import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { letterboxd } from './letterboxd.js'

const pageCases: Array<PageCase> = [
  ['https://letterboxd.com/dave', 'member', { username: 'dave' }],
  ['https://letterboxd.com/dave/films/', 'member', { username: 'dave' }],
  ['https://letterboxd.com/dave/films/diary/', 'member', { username: 'dave' }],
  [
    'https://letterboxd.com/dave/list/official-top-250-narrative-feature-films/',
    'member',
    { username: 'dave' },
  ],
  ['https://letterboxd.com/Dave', 'member', { username: 'Dave' }],
  ['https://letterboxd.com/journal/', 'journal', {}],
  ['https://letterboxd.com/journal', 'journal', {}],
  ['https://letterboxd.com/journal/the-best-films-of-the-year', 'journal', {}],
  ['https://letterboxd.com/dave/rss/', 'member', { username: 'dave' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.letterboxd.com/dave', 'member', { username: 'dave' }],
]

const refusedPageValues: Array<string> = [
  'https://letterboxd.com',
  'https://letterboxd.com/robots.txt',
  'https://example.com/letterboxd',
  'https://example.org/letterboxd',
  'https://letterboxd.com/',
]

describe('letterboxd', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://letterboxd.com/Journal'
    const expected = 'journal'
    const page = letterboxd.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(letterboxd, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(letterboxd.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(letterboxd, [value, key, params], true)
    })
  })

  it('should build the films page of a member', () => {
    const value = { username: 'dave' }
    const expected = 'https://letterboxd.com/dave/films/'

    expect(letterboxd.buildUrl('films', value)).toBe(expected)
  })

  it('should return undefined for the films page of a dotted name', () => {
    const value = { username: 'robots.txt' }

    expect(letterboxd.buildUrl('films', value)).toBeUndefined()
  })
})
