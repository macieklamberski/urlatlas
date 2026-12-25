import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { spreaker } from './spreaker.js'

const pageCases: Array<PageCase> = [
  ['https://www.spreaker.com/podcast/my-show--12345', 'show', { slug: 'my-show', showId: '12345' }],
  ['https://www.spreaker.com/show/12345', 'show', { showId: '12345' }],
  [
    'https://www.spreaker.com/podcast/spreaker-live-show--1433865',
    'show',
    { slug: 'spreaker-live-show', showId: '1433865' },
  ],
  [
    'https://www.spreaker.com/podcast/spreaker-live-show--1433865/episodes/456',
    'show',
    { slug: 'spreaker-live-show', showId: '1433865' },
  ],
  ['https://www.spreaker.com/show/1433865', 'show', { showId: '1433865' }],
  ['https://www.spreaker.com/show/1433865/episodes', 'show', { showId: '1433865' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://spreaker.com/podcast/my-show--12345', 'show', { slug: 'my-show', showId: '12345' }],
  [
    'https://www.spreaker.com/Podcast/spreaker-live-show--1433865',
    'show',
    { slug: 'spreaker-live-show', showId: '1433865' },
  ],
  ['https://www.spreaker.com/Show/1433865', 'show', { showId: '1433865' }],
]

const refusedPageValues: Array<string> = [
  'https://www.spreaker.com/',
  'https://example.com/show/12345',
  'https://spreaker.com',
  'https://example.com',
  'https://example.com/',
  'https://www.spreaker.com/podcast/my-show',
  'https://www.spreaker.com/podcast/my-show--12345x',
]

describe('spreaker', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(spreaker, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(spreaker.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.spreaker.com/Podcast/my-show--12345'
    const page = spreaker.readUrl(value)

    expect(page?.key).toBe('show')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(spreaker, [value, key, params], true)
    })
  })
})
