import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { prlog } from './prlog.js'

const pageCases: Array<PageCase> = [
  ['https://pressroom.prlog.org/Example_Co/', 'pressroom', { pressroomId: 'Example_Co' }],
  ['https://pressroom.prlog.org/Example_Co/latest.xml', 'pressroom', { pressroomId: 'Example_Co' }],
  ['https://pressroom.prlog.org/example_co/', 'pressroom', { pressroomId: 'example_co' }],
  ['http://pressroom.prlog.org/Example_Co/', 'pressroom', { pressroomId: 'Example_Co' }],
]

const refusedPageValues: Array<string> = [
  'https://pressroom.prlog.org/',
  'https://www.prlog.org/news/tag/equity/',
  'https://example.com/Example_Co/',
]

describe('prlog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(prlog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(prlog.readUrl(value)).toBeUndefined()
  })
})
