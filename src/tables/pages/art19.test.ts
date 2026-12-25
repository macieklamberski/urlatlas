import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { art19 } from './art19.js'

const pageCases: Array<PageCase> = [
  ['https://art19.com/shows/my-show', 'show', { slug: 'my-show' }],
  ['https://art19.com/shows/example-show', 'show', { slug: 'example-show' }],
  ['https://art19.com/shows/example-show/episodes/abc123', 'show', { slug: 'example-show' }],
  ['https://rss.art19.com/my-show', 'show', { slug: 'my-show' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.art19.com/shows/example-show', 'show', { slug: 'example-show' }],
  ['https://www.art19.com/Shows/my-show', 'show', { slug: 'my-show' }],
  ['https://art19.com/Shows/example-show', 'show', { slug: 'example-show' }],
]

const refusedPageValues: Array<string> = [
  'https://art19.com/shows/58dacbdc-646e-4585-9914-19c3de11d1ba',
  'https://art19.com/',
  'https://example.com/shows/my-show',
  'https://example.com/shows/example-show',
  'https://example.com/',
]

describe('art19', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(art19, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(art19.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://art19.com/Shows/my-show'
    const page = art19.readUrl(value)

    expect(page?.key).toBe('show')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(art19, [value, key, params], true)
    })
  })
})
