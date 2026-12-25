import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { producthunt } from './producthunt.js'

const pageCases: Array<PageCase> = [
  ['https://www.producthunt.com/products/notion', 'product', { slug: 'notion' }],
  ['https://www.producthunt.com/products/notion/reviews', 'product', { slug: 'notion' }],
  ['https://www.producthunt.com/topics/productivity', 'topic', { topic: 'productivity' }],
  ['https://www.producthunt.com/', 'home', {}],
  ['https://www.producthunt.com/topics', 'home', {}],
  ['https://www.producthunt.com/topics/productivity/launches', 'home', {}],
  ['https://www.producthunt.com/categories/tech', 'home', {}],
  ['https://www.producthunt.com/@alice', 'home', {}],
  [
    'https://www.producthunt.com/topics/artificial-intelligence',
    'topic',
    { topic: 'artificial-intelligence' },
  ],
  ['https://www.producthunt.com/posts/some-product', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.producthunt.com/Products/notion', 'product', { slug: 'notion' }],
  ['https://producthunt.com/products/notion', 'product', { slug: 'notion' }],
  ['https://www.producthunt.com/topics/productivity/', 'topic', { topic: 'productivity' }],
  ['https://www.producthunt.com/Topics/productivity', 'topic', { topic: 'productivity' }],
  ['https://producthunt.com/', 'home', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/products/notion',
  'https://example.com/producthunt',
  'https://example.com/',
]

describe('producthunt', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(producthunt, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(producthunt.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.producthunt.com/Products/notion'
    const page = producthunt.readUrl(value)

    expect(page?.key).toBe('product')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(producthunt, [value, key, params], true)
    })
  })
})
