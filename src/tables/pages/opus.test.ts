import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { opus } from './opus.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/opus4/solrsearch/index/search/searchtype/collection/id/55',
    'collection',
    {
      scheme: 'https',
      host: 'example.com',
      base: ['opus4'],
      pairs: ['searchtype', 'collection', 'id', '55'],
    },
  ],
  [
    'https://example.com/solrsearch/index/search/searchtype/simple/query/thesis/rows/10',
    'search',
    {
      scheme: 'https',
      host: 'example.com',
      pairs: ['searchtype', 'simple', 'query', 'thesis', 'rows', '10'],
    },
  ],
  [
    'https://example.com/opus4/layouts/opus4-zwi2/js/frontdoorutil.js',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['opus4'], layout: 'opus4-zwi2' },
  ],
  [
    'https://example.com/layouts/opus4/js/frontdoorutil.js',
    'asset',
    { scheme: 'https', host: 'example.com', layout: 'opus4' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/solrsearch/index/search/searchtype/latest',
  'https://example.com/solrsearch/index/search',
  'https://example.com/layouts/opus4/js/search.js',
  'https://example.com/solrsearch/index/search/searchtype/Collection/id/112',
  'https://example.com/solrsearch/index/search/SearchType/collection/ID/112',
  'https://example.com/solrsearch/index/search/searchtype/collection/id/abc',
  'https://example.com/solrsearch/index/search/searchtype/series/id/3',
  'https://example.com/solrsearch/index/search/searchtype/simple',
  'https://example.com/solrsearch/index/search/searchtype/simple/query/*:*/yearfq/',
  'https://example.com/solrsearch/index/search/searchtype/simple/query/*:*/yearfq//doctypefq/article/start/0/rows/10',
]

describe('opus', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(opus, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(opus.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/opus4/Solrsearch/index/search/searchtype/collection/id/55'
    const options = { isAnyHost: true }
    const page = opus.readUrl(value, options)

    expect(page?.key).toBe('collection')
    expect(page?.isLenientMatch).toBe(true)
  })
})
