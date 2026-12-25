import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { blogalia } from './blogalia.js'

const pageCases: Array<PageCase> = [
  ['https://example.blogalia.com/', 'blog', { host: 'example.blogalia.com', scheme: 'https' }],
  [
    'https://example.blogalia.com/historias/12345',
    'blog',
    { host: 'example.blogalia.com', scheme: 'https' },
  ],
  ['https://www.blogalia.com/', 'blog', { host: 'www.blogalia.com', scheme: 'https' }],
  ['http://example.blogalia.com/', 'blog', { host: 'example.blogalia.com', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example.blogalia.com/',
  'https://blogalia.com/',
  'https://example.blogia.com/',
  'https://example.com/',
]

describe('blogalia', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(blogalia, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(blogalia.readUrl(value)).toBeUndefined()
  })
})
