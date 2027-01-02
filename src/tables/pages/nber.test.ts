import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { nber } from './nber.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.nber.org/programs-projects/programs-working-groups/asset-pricing',
    'program',
    { program: 'asset-pricing' },
  ],
  ['https://www.nber.org/papers', 'papers', {}],
  ['https://back.nber.org/rss/new.xml', 'papers', {}],
  ['https://www.nber.org/rss/new.xml', 'papers', {}],
  ['https://back.nber.org/rss/newefg.xml', 'papers', { program: 'efg' }],
  ['https://www.nber.org/rss/newefg.xml', 'papers', { program: 'efg' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://nber.org/papers', 'papers', {}],
  ['https://www.nber.org/papers/', 'papers', {}],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://back.nber.org/rss/newefg.xml', 'https://www.nber.org/papers'],
]

const refusedPageValues: Array<string> = [
  'https://www.nber.org/',
  'https://www.nber.org/papers/w10000',
  'https://back.nber.org/rss/digest.xml',
  'https://example.com/papers',
]

describe('nber', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(nber, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(nber.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(nber.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(nber, [value, key, params], true)
    })
  })
})
