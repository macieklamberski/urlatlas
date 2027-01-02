import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { freelists } from './freelists.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.freelists.org/post/haiku/Nightly-builds', 'https://www.freelists.org/list/haiku'],
  ['https://www.freelists.org/archive/haiku/12-2026', 'https://www.freelists.org/list/haiku'],
]

const pageCases: Array<PageCase> = [
  ['https://www.freelists.org/list/haiku', 'list', { list: 'haiku', scheme: 'https' }],
  ['https://www.freelists.org/archive/haiku', 'list', { list: 'haiku', scheme: 'https' }],
  ['https://www.freelists.org/archive/haiku/12-2026', 'list', { list: 'haiku', scheme: 'https' }],
  [
    'https://www.freelists.org/post/haiku/Nightly-builds',
    'list',
    { list: 'haiku', scheme: 'https' },
  ],
  ['https://www.freelists.org/webpage/haiku', 'list', { list: 'haiku', scheme: 'https' }],
  ['https://www.freelists.org/feed/haiku', 'list', { list: 'haiku', scheme: 'https' }],
  ['https://www.freelists.org/archive/haiku/', 'list', { list: 'haiku', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.freelists.org/List/haiku', 'list', { list: 'haiku', scheme: 'https' }],
  ['https://freelists.org/list/haiku', 'list', { list: 'haiku', scheme: 'https' }],
]

describe('freelists', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(freelists, [value, key, params], false)
  })

  it('should return undefined for a category of lists', () => {
    const value = 'https://www.freelists.org/cat/Computer_Science'

    expect(freelists.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(freelists, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(freelists.getMainUrl(value)).toBe(expected)
  })
})
