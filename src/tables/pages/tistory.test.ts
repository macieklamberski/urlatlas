import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { tistory } from './tistory.js'

const pageCases: Array<PageCase> = [
  ['https://example.tistory.com/', 'blog', { host: 'example.tistory.com', scheme: 'https' }],
  ['https://alice.tistory.com', 'blog', { host: 'alice.tistory.com', scheme: 'https' }],
  ['https://alice.tistory.com/123', 'blog', { host: 'alice.tistory.com', scheme: 'https' }],
  ['http://alice.tistory.com/123', 'blog', { host: 'alice.tistory.com', scheme: 'http' }],
  ['https://alice.tistory.com/feed', 'blog', { host: 'alice.tistory.com', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://tistory.com/',
  'https://example.com/',
  'https://blog.example.tistory.com',
  'https://tistory.com',
  'https://www.tistory.com',
  'https://example.com',
]

describe('tistory', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(tistory, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(tistory.readUrl(value)).toBeUndefined()
  })
})
