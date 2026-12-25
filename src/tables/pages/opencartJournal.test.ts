import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { opencartJournal } from './opencartJournal.js'

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/', 'store', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/shop/', 'store', { scheme: 'https', host: 'example.com', base: ['shop'] }],
  [
    'https://example.com/shop/index.php?route=common/home',
    'store',
    { scheme: 'https', host: 'example.com', base: ['shop'], file: 'index.php' },
  ],
  ['http://example.com/shop', 'store', { scheme: 'http', host: 'example.com', file: 'shop' }],
]

const refusedPageValues: Array<string> = ['https://example.com/shop/']

describe('opencartJournal', () => {
  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(opencartJournal, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s, which names no platform', (value) => {
    expect(opencartJournal.readUrl(value)).toBeUndefined()
  })
})
