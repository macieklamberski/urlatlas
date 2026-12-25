import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { learnku } from './learnku.js'

const pageCases: Array<PageCase> = [
  ['https://learnku.com/laravel', 'community', { community: 'laravel' }],
  ['https://learnku.com/', 'home', {}],
  ['https://learnku.com/feed', 'home', {}],
  ['https://learnku.com/laravel/feed', 'community', { community: 'laravel' }],
]

const edgePageCases: Array<PageCase> = [
  ['http://www.learnku.com/laravel', 'community', { community: 'laravel' }],
]

const refusedPageValues: Array<string> = ['https://example.com/', 'https://example.com/laravel']

describe('learnku', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(learnku, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(learnku.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(learnku, [value, key, params], true)
    })
  })
})
