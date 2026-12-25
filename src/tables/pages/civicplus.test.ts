import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { civicplus } from './civicplus.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/Areas/Layout/Assets/Scripts/Search.js',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'http://www.example.org/areas/layout/assets/scripts/search.js',
    'asset',
    { scheme: 'http', host: 'www.example.org' },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.com/Areas/Layout/Scripts/Search.js',
  'https://example.com/',
]

describe('civicplus', () => {
  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(civicplus, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
    const options = { isAnyHost: true }

    expect(civicplus.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://example.com/AReas/Layout/Assets/Scripts/Search.js'
    const options = { isAnyHost: true }
    const page = civicplus.readUrl(value, options)

    expect(page?.key).toBe('asset')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({ scheme: 'https', host: 'example.com' })
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s on any host as the %s page',
      (value, key, params) => {
        expectRead(civicplus, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
