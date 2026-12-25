import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { edlio } from './edlio.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/apps/classes/67890/assignments/',
    'class',
    { classId: '67890', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/apps/classes/67890',
    'class',
    { classId: '67890', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/apps/js/common/list-pack.js',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/apps/classes/abc/',
  'https://example.com/apps/news/',
]

describe('edlio', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(edlio, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(edlio.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Apps/classes/67890'
    const options = { isAnyHost: true }
    const page = edlio.readUrl(value, options)

    expect(page?.key).toBe('class')
    expect(page?.isLenientMatch).toBe(true)
  })
})
