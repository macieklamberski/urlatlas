import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { overblog } from './overblog.js'

const pageCases: Array<PageCase> = [
  ['https://alice.over-blog.com/', 'blog', { host: 'alice.over-blog.com', scheme: 'https' }],
  [
    'https://alice.overblog.com/2024/01/post',
    'blog',
    { host: 'alice.overblog.com', scheme: 'https' },
  ],
  ['https://alice.over.blog/', 'blog', { host: 'alice.over.blog', scheme: 'https' }],
  ['http://alice.over-blog.fr/', 'blog', { host: 'alice.over-blog.fr', scheme: 'http' }],
  ['https://alice.over-blog.co.uk/', 'blog', { host: 'alice.over-blog.co.uk', scheme: 'https' }],
  [
    'http://imam.almahdi.over-blog.com/',
    'blog',
    { host: 'imam.almahdi.over-blog.com', scheme: 'http' },
  ],
  [
    'http://www.manuelnhuf801.over.blog/',
    'blog',
    { host: 'www.manuelnhuf801.over.blog', scheme: 'http' },
  ],
  [
    'http://www.imam-almahdi.over-blog.com/',
    'blog',
    { host: 'www.imam-almahdi.over-blog.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://over-blog.com/',
  'https://www.over-blog.com/',
  'https://over-blog.example.com/',
  'https://example.com/',
  'not-a-url',
]

describe('overblog', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(overblog, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(overblog.readUrl(value)).toBeUndefined()
  })
})
