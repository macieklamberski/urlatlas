import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mataroa } from './mataroa.js'

const pageCases: Array<PageCase> = [
  ['https://alice.mataroa.blog/', 'blog', { host: 'alice.mataroa.blog', scheme: 'https' }],
  [
    'https://alice.mataroa.blog/2024/01/post',
    'blog',
    { host: 'alice.mataroa.blog', scheme: 'https' },
  ],
  ['http://alice.mataroa.blog/', 'blog', { host: 'alice.mataroa.blog', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.mataroa.blog/',
  'https://mataroa.blog/',
  'https://www.mataroa.blog/',
  'https://a.b.mataroa.blog/',
  'https://example.com/',
]

describe('mataroa', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(mataroa, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(mataroa.readUrl(value)).toBeUndefined()
  })
})
