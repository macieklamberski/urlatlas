import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { csdn } from './csdn.js'

const pageCases: Array<PageCase> = [
  ['https://blog.csdn.net/someuser/article/details/1', 'blog', { username: 'someuser' }],
  ['https://blog.csdn.net/csdnnews', 'blog', { username: 'csdnnews' }],
  ['http://blog.csdn.net/csdnnews', 'blog', { username: 'csdnnews' }],
  ['https://blog.csdn.net/csdnnews/article/details/12345', 'blog', { username: 'csdnnews' }],
]

const refusedPageValues: Array<string> = [
  'https://blog.csdn.net/',
  'https://example.com/someuser',
  'https://www.csdn.net/',
  'https://example.com',
  'https://example.com/',
]

describe('csdn', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(csdn, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(csdn.readUrl(value)).toBeUndefined()
  })
})
