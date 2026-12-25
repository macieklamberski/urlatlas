import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { atwiki } from './atwiki.js'

const pageCases: Array<PageCase> = [
  ['https://w.atwiki.jp/mywiki/pages/1.html', 'wiki', { wiki: 'mywiki' }],
  ['https://w.atwiki.jp/example/', 'wiki', { wiki: 'example' }],
  ['https://w.atwiki.jp/example/pages/1.html', 'wiki', { wiki: 'example' }],
  ['https://w.atwiki.jp/example/?page=Menu', 'wiki', { wiki: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://w.atwiki.jp/',
  'https://example.com/mywiki',
  'https://atwiki.jp/news/29',
  'https://example.com/example/',
  'https://example.com/',
]

describe('atwiki', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(atwiki, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(atwiki.readUrl(value)).toBeUndefined()
  })
})
