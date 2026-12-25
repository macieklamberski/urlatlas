import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { canalblog } from './canalblog.js'

const pageCases: Array<PageCase> = [
  ['https://alice.canalblog.com/', 'blog', { host: 'alice.canalblog.com', scheme: 'https' }],
  [
    'https://alice.canalblog.com/archives/2024/05/19/12345678.html',
    'blog',
    { host: 'alice.canalblog.com', scheme: 'https' },
  ],
  ['http://alice.canalblog.com/', 'blog', { host: 'alice.canalblog.com', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.canalblog.com/',
  'https://www.canalblog.com/',
  'https://canalblog.com/',
  'https://example.com/',
]

describe('canalblog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(canalblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(canalblog.readUrl(value)).toBeUndefined()
  })
})
