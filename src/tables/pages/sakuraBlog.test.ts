import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { sakuraBlog } from './sakuraBlog.js'

const pageCases: Array<PageCase> = [
  ['http://alice.sblo.jp/', 'blog', { host: 'alice.sblo.jp', scheme: 'http' }],
  ['http://alice.sblo.jp/article/123456.html', 'blog', { host: 'alice.sblo.jp', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  ['http://www.alice.sblo.jp/', 'blog', { host: 'alice.sblo.jp', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'http://sblo.jp/',
  'http://www.sblo.jp/',
  'http://blog.alice.sblo.jp/',
  'https://alice.seesaa.net/',
  'https://example.com/',
]

describe('sakuraBlog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(sakuraBlog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sakuraBlog.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(sakuraBlog, [value, key, params], true)
    })
  })
})
