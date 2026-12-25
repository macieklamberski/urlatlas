import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { svbtle } from './svbtle.js'

const pageCases: Array<PageCase> = [['https://svbtle.com/', 'platform', {}]]

const edgePageCases: Array<PageCase> = [['https://www.svbtle.com/about', 'platform', {}]]

const refusedPageValues: Array<string> = ['https://alice.svbtle.com/', 'https://example.com/']

describe('svbtle', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(svbtle, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(svbtle.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(svbtle, [value, key, params], true)
    })
  })
})
