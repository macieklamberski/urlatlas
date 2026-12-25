import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { paragraph } from './paragraph.js'

const pageCases: Array<PageCase> = [
  ['https://paragraph.com/@example', 'blog', { username: 'example' }],
  ['https://paragraph.com/@blog', 'blog', { username: 'blog' }],
  ['https://paragraph.com/@optimism/some-post-slug', 'blog', { username: 'optimism' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.paragraph.com/@user', 'blog', { username: 'user' }],
]

const refusedPageValues: Array<string> = [
  'https://paragraph.com/',
  'https://example.com/@example',
  'https://example.com',
  'https://paragraph.com/about',
]

describe('paragraph', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(paragraph, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(paragraph.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(paragraph, [value, key, params], true)
    })
  })
})
