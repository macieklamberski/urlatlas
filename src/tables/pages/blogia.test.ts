import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { blogia } from './blogia.js'

const pageCases: Array<PageCase> = [
  ['https://alice.blogia.com/', 'blog', { blog: 'alice', domain: 'blogia.com', scheme: 'https' }],
  [
    'https://alice.blogia.com/2020/042201-el-techo-.php',
    'blog',
    { blog: 'alice', domain: 'blogia.com', scheme: 'https' },
  ],
  [
    'http://alice.blogia.com/temas/reflexiones/',
    'blog',
    { blog: 'alice', domain: 'blogia.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.blogia.com/',
  'https://blogia.com/',
  'https://www.blogia.com/',
  'https://example.com/',
]

describe('blogia', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(blogia, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(blogia.readUrl(value)).toBeUndefined()
  })
})
