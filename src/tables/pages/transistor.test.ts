import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { transistor } from './transistor.js'

const pageCases: Array<PageCase> = [
  [
    'https://alice.transistor.fm/',
    'show',
    { slug: 'alice', domain: 'transistor.fm', scheme: 'https' },
  ],
  [
    'https://alice.transistor.fm/episodes/one',
    'show',
    { slug: 'alice', domain: 'transistor.fm', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://transistor.fm/',
  'https://www.transistor.fm/',
  'https://a.b.transistor.fm/',
  'https://example.com/',
]

const feedPageCases: Array<PageCase> = [
  ['https://feeds.transistor.fm/example-show', 'feedHost', { scheme: 'https' }],
  ['https://feeds.transistor.fm/example-show/', 'feedHost', { scheme: 'https' }],
]

describe('transistor', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(transistor, [value, key, params], false)
  })

  it('should write no page for a feed, whose slug is not always the subdomain of its site', () => {
    const value = 'https://feeds.transistor.fm/example-show'

    expect(transistor.getMainUrl(value)).toBeUndefined()
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(transistor, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(transistor.readUrl(value)).toBeUndefined()
  })
})
