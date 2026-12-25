import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { observable } from './observable.js'

const pageCases: Array<PageCase> = [
  ['https://observablehq.com/@alice', 'user', { owner: 'alice' }],
  ['https://observablehq.com/@alice/some-notebook', 'user', { owner: 'alice' }],
  [
    'https://observablehq.com/@observablehq/collection/visualization',
    'collection',
    { owner: 'observablehq', collection: 'visualization' },
  ],
  [
    'https://observablehq.com/@observablehq/-/collection/working-with-data',
    'collection',
    { owner: 'observablehq', collection: 'working-with-data' },
  ],
  ['https://observablehq.com/recent', 'recent', {}],
  ['https://observablehq.com/public?sort=publish_time', 'recent', {}],
  ['https://observablehq.com/trending', 'trending', {}],
  ['https://observablehq.com/public', 'trending', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.observablehq.com/@alice', 'user', { owner: 'alice' }],
  [
    'https://observablehq.com/@observablehq/Collection/visualization',
    'collection',
    { owner: 'observablehq', collection: 'visualization' },
  ],
  ['https://observablehq.com/public?sort=Publish_Time', 'recent', {}],
  ['https://observablehq.com/public/', 'trending', {}],
  ['https://observablehq.com/recent/', 'recent', {}],
  ['https://observablehq.com/trending/', 'trending', {}],
  ['https://observablehq.com/Public', 'trending', {}],
  ['https://observablehq.com/Trending', 'trending', {}],
]

const refusedPageValues: Array<string> = [
  'https://observablehq.com/about',
  'https://observablehq.com/',
  'https://example.com/@alice',
  'https://example.com',
]

describe('observable', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://observablehq.com/Recent'
    const expected = 'recent'
    const page = observable.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(observable, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(observable.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(observable, [value, key, params], true)
    })
  })
})
