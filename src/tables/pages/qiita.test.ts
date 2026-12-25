import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { qiita } from './qiita.js'

const pageCases: Array<PageCase> = [
  ['https://qiita.com/tags/python', 'tag', { tag: 'python' }],
  ['https://qiita.com/organizations/example', 'organization', { organization: 'example' }],
  ['https://qiita.com/popular-items', 'popularItems', {}],
  ['https://qiita.com/official-columns', 'officialColumns', {}],
  ['https://qiita.com/Qiita', 'user', { username: 'Qiita' }],
  ['https://qiita.com/Qiita/items/some-article', 'user', { username: 'Qiita' }],
  ['https://qiita.com/tags/javascript', 'tag', { tag: 'javascript' }],
  ['https://qiita.com/tags/feed', 'tag', { tag: 'feed' }],
  ['https://qiita.com/organizations/qiita-inc', 'organization', { organization: 'qiita-inc' }],
  ['https://qiita.com/official-columns/some-article', 'officialColumns', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.qiita.com/user', 'user', { username: 'user' }],
  ['https://qiita.com/Tags/javascript', 'tag', { tag: 'javascript' }],
  ['https://qiita.com/Organizations/qiita-inc', 'organization', { organization: 'qiita-inc' }],
  ['https://qiita.com/Popular-Items', 'popularItems', {}],
  ['https://qiita.com/Official-Columns', 'officialColumns', {}],
]

const refusedPageValues: Array<string> = [
  'https://qiita.com/',
  'https://example.com/Qiita',
  'https://qiita.com',
  'https://example.com',
]

describe('qiita', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(qiita, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(qiita.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://qiita.com/Tags/python'
    const page = qiita.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(qiita, [value, key, params], true)
    })
  })
})
