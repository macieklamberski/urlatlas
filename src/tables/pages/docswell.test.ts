import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { docswell } from './docswell.js'

const pageCases: Array<PageCase> = [
  ['https://www.docswell.com/', 'home', {}],
  ['https://www.docswell.com/latest', 'latest', {}],
  ['https://www.docswell.com/user/kota', 'user', { user: 'kota' }],
  ['https://www.docswell.com/user/kota/feed', 'user', { user: 'kota' }],
  ['https://www.docswell.com/s/kota/K3JML1-stl10-cnn', 'user', { user: 'kota' }],
  ['https://www.docswell.com/feed/latest', 'latest', {}],
]

const edgePageCases: Array<PageCase> = [['https://www.docswell.com/latest/', 'latest', {}]]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.docswell.com/user/KOTA', 'https://www.docswell.com/user/kota'],
  ['https://www.docswell.com/user/kota/feed', 'https://www.docswell.com/user/kota'],
  ['https://www.docswell.com/s/KOTA/K3JML1-stl10-cnn', 'https://www.docswell.com/user/kota'],
  ['https://www.docswell.com/feed/latest', 'https://www.docswell.com/latest'],
]

describe('docswell', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(docswell, [value, key, params], false)
  })

  it('should return undefined for a tag', () => {
    const value = 'https://www.docswell.com/tag/rss'

    expect(docswell.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(docswell, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(docswell.getMainUrl(value)).toBe(expected)
  })
})
