import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { librivox } from './librivox.js'

const pageCases: Array<PageCase> = [
  [
    'https://librivox.org/pride-and-prejudice-by-jane-austen',
    'audiobook',
    { slug: 'pride-and-prejudice-by-jane-austen' },
  ],
  ['https://librivox.org/author/85', 'site', {}],
  ['https://librivox.org/pages/librivox-feeds/', 'site', {}],
  ['https://librivox.org/', 'site', {}],
  ['https://librivox.org/rss/12345', 'site', {}],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://librivox.org/pride-and-prejudice-by-jane-austen/',
    'audiobook',
    { slug: 'pride-and-prejudice-by-jane-austen' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/pride-and-prejudice-by-jane-austen/']

describe('librivox', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(librivox, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(librivox.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(librivox, [value, key, params], true)
    })
  })
})
