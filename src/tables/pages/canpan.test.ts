import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { canpan } from './canpan.js'

const pageCases: Array<PageCase> = [
  ['https://blog.canpan.info/alice/', 'blog', { blog: 'alice' }],
  ['https://blog.canpan.info/alice/archive/573', 'blog', { blog: 'alice' }],
  ['https://blog.canpan.info/Alice_Blog/', 'blog', { blog: 'Alice_Blog' }],
  ['http://blog.canpan.info/alice/', 'blog', { blog: 'alice' }],
  ['https://blog.canpan.info/Alice/', 'blog', { blog: 'Alice' }],
]

const refusedPageValues: Array<string> = [
  'https://blog.canpan.info/',
  'https://fields.canpan.info/alice/',
  'https://example.com/alice/',
]

describe('canpan', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(canpan, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(canpan.readUrl(value)).toBeUndefined()
  })
})
