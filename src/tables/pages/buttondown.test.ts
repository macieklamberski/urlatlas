import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { buttondown } from './buttondown.js'

const pageCases: Array<PageCase> = [
  ['https://buttondown.com/alice', 'newsletter', { username: 'alice' }],
  ['https://buttondown.email/alice', 'newsletter', { username: 'alice' }],
  ['https://buttondown.com/alice/archive', 'newsletter', { username: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.buttondown.com/user', 'newsletter', { username: 'user' }],
  ['https://www.buttondown.email/alice', 'newsletter', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://buttondown.com/',
  'https://example.com/alice',
  'https://buttondown.com',
  'https://example.com',
  'https://example.com/',
]

describe('buttondown', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(buttondown, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(buttondown.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(buttondown, [value, key, params], true)
    })
  })
})
