import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { teletype } from './teletype.js'

const pageCases: Array<PageCase> = [
  ['https://teletype.in/@alice', 'blog', { username: 'alice' }],
  ['https://teletype.in/@alice/BJiAh0PhG', 'blog', { username: 'alice' }],
  ['https://teletype.in/@%D0%B0%D0%BB%D0%B8%D1%81%D0%B0', 'blog', { username: 'алиса' }],
  ['https://teletype.in/@%E0%A4%A', 'blog', { username: '%E0%A4%A' }],
]

const refusedPageValues: Array<string> = [
  'https://teletype.in/',
  'https://teletype.in/about',
  'https://teletype.in/rss/alice',
  'https://teletype.in/@',
  'https://journal.teletype.in/',
  'https://example.com/@alice',
]

describe('teletype', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(teletype, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(teletype.readUrl(value)).toBeUndefined()
  })
})
