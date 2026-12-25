import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { parsiblog } from './parsiblog.js'

const pageCases: Array<PageCase> = [
  ['http://alice.parsiblog.com/', 'blog', { blog: 'alice', domain: 'parsiblog.com' }],
  ['http://alice.parsiblog.ir/', 'blog', { blog: 'alice', domain: 'parsiblog.ir' }],
  ['https://Alice.ParsiBlog.com/Posts/12/', 'blog', { blog: 'alice', domain: 'parsiblog.com' }],
]

const edgePageCases: Array<PageCase> = [
  ['http://www.alice.parsiblog.com/', 'blog', { blog: 'alice', domain: 'parsiblog.com' }],
  ['http://www.alice.parsiblog.ir/', 'blog', { blog: 'alice', domain: 'parsiblog.ir' }],
]

const refusedPageValues: Array<string> = [
  'http://parsiblog.com/',
  'http://www.ParsiBlog.com/',
  'http://www.parsiblog.ir/',
  'http://x.alice.parsiblog.com/',
  'http://x.alice.parsiblog.ir/',
  'http://www.x.alice.parsiblog.com/',
  'http://example.com/',
]

describe('parsiblog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(parsiblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(parsiblog.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(parsiblog, [value, key, params], true)
    })
  })
})
