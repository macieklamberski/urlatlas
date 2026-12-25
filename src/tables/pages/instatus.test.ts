import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { instatus } from './instatus.js'

const pageCases: Array<PageCase> = [
  ['https://alice.instatus.com/', 'status', { host: 'alice.instatus.com', scheme: 'https' }],
  ['https://instatus.com/', 'platform', { scheme: 'https' }],
  [
    'https://example.instatus.com/en-us/history.rss',
    'status',
    { host: 'example.instatus.com', scheme: 'https' },
  ],
  [
    'https://example.instatus.com/en-us/history.atom',
    'status',
    { host: 'example.instatus.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://status.example.com/zh-tw',
  'https://status.example.com/',
  'https://status.example.com/history',
  'https://status.example.com/default/cmsg8106700fq1aoau4cl0ddt',
  'https://status.example.com/zh-tw/history/1',
]

describe('instatus', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(instatus, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(instatus.readUrl(value)).toBeUndefined()
  })
})
