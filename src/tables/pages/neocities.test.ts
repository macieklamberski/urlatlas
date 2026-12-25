import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { neocities } from './neocities.js'

const pageCases: Array<PageCase> = [
  ['https://neocities.org/site/example-site', 'site', { username: 'example-site' }],
  ['https://example-site.neocities.org/', 'site', { username: 'example-site' }],
  ['https://static.neocities.org/', 'site', { username: 'static' }],
  ['https://example-site.neocities.org/about.html', 'site', { username: 'example-site' }],
  ['https://neocities.org/site/example-site.rss', 'site', { username: 'example-site' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.neocities.org/site/example-site', 'site', { username: 'example-site' }],
  ['https://neocities.org/Site/example-site', 'site', { username: 'example-site' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example-site.neocities.org/',
  'https://neocities.org/browse',
  'https://www.neocities.org/',
  'https://blog.example-site.neocities.org/',
  'https://example.com/site/example-site',
  'https://neocities.org/',
  'https://example.com/',
]

describe('neocities', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(neocities, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(neocities.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://neocities.org/Site/example-site'
    const page = neocities.readUrl(value)

    expect(page?.key).toBe('site')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(neocities, [value, key, params], true)
    })
  })
})
