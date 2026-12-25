import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { tildes } from './tildes.js'

const pageCases: Array<PageCase> = [
  ['https://tildes.net/~comp', 'group', { group: 'comp' }],
  ['https://tildes.net/~comp?tag=python', 'group', { group: 'comp', tag: 'python' }],
  ['https://tildes.net/', 'home', {}],
  ['https://tildes.net/groups', 'home', {}],
  ['https://tildes.net/~tech', 'group', { group: 'tech' }],
  ['https://tildes.net', 'home', {}],
  ['https://tildes.net/~tech/some-topic', 'group', { group: 'tech' }],
  ['https://tildes.net/~tech?tag=programming', 'group', { group: 'tech', tag: 'programming' }],
  ['https://tildes.net/?tag=programming', 'home', { tag: 'programming' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.tildes.net/~science', 'group', { group: 'science' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/~comp',
  'https://example.com',
  'https://example.com/',
]

describe('tildes', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(tildes, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(tildes.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://tildes.net/~comp?Tag=python'
    const page = tildes.readUrl(value)

    expect(page?.key).toBe('group')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(tildes, [value, key, params], true)
    })
  })
})
