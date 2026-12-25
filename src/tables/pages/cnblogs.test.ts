import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { cnblogs } from './cnblogs.js'

const pageCases: Array<PageCase> = [
  ['https://www.cnblogs.com/someuser/p/123.html', 'blog', { username: 'someuser' }],
  ['https://www.cnblogs.com/example/', 'blog', { username: 'example' }],
  ['https://www.cnblogs.com/example/p/123456.html', 'blog', { username: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://cnblogs.com/example', 'blog', { username: 'example' }],
  ['http://cnblogs.com/example', 'blog', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://www.cnblogs.com/',
  'https://www.cnblogs.com/skins.aspx',
  'https://example.com/someuser',
  'https://example.com/user',
  'https://example.com/',
]

describe('cnblogs', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(cnblogs, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(cnblogs.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(cnblogs, [value, key, params], true)
    })
  })
})
