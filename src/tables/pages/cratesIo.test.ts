import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { cratesIo } from './cratesIo.js'

const pageCases: Array<PageCase> = [
  ['https://crates.io/crates/serde', 'crate', { crate: 'serde' }],
  ['https://crates.io/', 'home', {}],
  ['https://crates.io/crates/example-crate', 'crate', { crate: 'example-crate' }],
  ['https://crates.io/crates/example_crate', 'crate', { crate: 'example_crate' }],
  ['https://crates.io/crates/example-crate/1.0.0', 'crate', { crate: 'example-crate' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://crates.io/Crates/Example', 'crate', { crate: 'Example' }],
]

const refusedPageValues: Array<string> = [
  'https://crates.io/search?q=serde',
  'https://example.com/crates/serde',
  'https://example.com/crates/example-crate',
  'https://example.com/',
  'https://crates.io/crates',
]

describe('cratesIo', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(cratesIo, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(cratesIo.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://crates.io/Crates/serde'
    const page = cratesIo.readUrl(value)

    expect(page?.key).toBe('crate')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(cratesIo, [value, key, params], true)
    })
  })
})
