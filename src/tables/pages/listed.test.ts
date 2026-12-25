import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { listed } from './listed.js'

const pageCases: Array<PageCase> = [
  ['https://listed.to/@writer', 'blog', { username: 'writer' }],
  ['https://listed.to/@Listed', 'blog', { username: 'Listed' }],
  ['https://listed.to/@Listed/some-post-slug', 'blog', { username: 'Listed' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.listed.to/@user', 'blog', { username: 'user' }],
]

const refusedPageValues: Array<string> = [
  'https://listed.to/',
  'https://example.com/',
  'https://listed.to',
  'https://example.com',
  'https://listed.to/about',
]

describe('listed', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(listed, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(listed.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(listed, [value, key, params], true)
    })
  })
})
