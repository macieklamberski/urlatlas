import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { jimdo } from './jimdo.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.jimdofree.com/?tag=travel',
    'tag',
    { tag: 'travel', scheme: 'https', host: 'example.jimdofree.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://alice.jimdofree.com/',
  'https://example.jimdofree.com/rss/blog',
]

describe('jimdo', () => {
  it('should read the tag page of a site on jimdoweb.com', () => {
    const value = 'https://example.jimdoweb.com/?tag=travel'
    const page = jimdo.readUrl(value)

    expect(page?.key).toBe('tag')
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(jimdo, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(jimdo.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.jimdofree.com/?Tag=travel'
    const page = jimdo.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })
})
