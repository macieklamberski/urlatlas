import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { rubygems } from './rubygems.js'

const pageCases: Array<PageCase> = [
  ['https://rubygems.org/gems/RedCloth', 'gem', { gem: 'RedCloth' }],
  ['https://rubygems.org/', 'home', {}],
  ['https://rubygems.org/gems/example', 'gem', { gem: 'example' }],
  ['https://rubygems.org/gems/example-gem', 'gem', { gem: 'example-gem' }],
  ['https://rubygems.org/gems/example_gem/versions/1.0.0', 'gem', { gem: 'example_gem' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://rubygems.org/Gems/ExampleGem', 'gem', { gem: 'ExampleGem' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/gems/example',
  'https://example.com/',
]

describe('rubygems', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(rubygems, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(rubygems.readUrl(value)).toBeUndefined()
  })

  it('should drop the account key from the main URL of a page', () => {
    const value = 'https://rubygems.org/gems/rails?api_key=0123456789abcdef'
    const expected = 'https://rubygems.org/gems/rails'

    expect(rubygems.getMainUrl(value)).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://rubygems.org/Gems/RedCloth'
    const page = rubygems.readUrl(value)

    expect(page?.key).toBe('gem')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(rubygems, [value, key, params], true)
    })
  })
})
