import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wpengine } from './wpengine.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.wpenginepowered.com/tag/news/',
    'tag',
    { tag: 'news', scheme: 'https', host: 'example.wpenginepowered.com' },
  ],
  ['https://example.wpengine.com/', 'site', { scheme: 'https', host: 'example.wpengine.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.wpengine.com/category/news/page/2/',
    'category',
    { category: ['news'], rest: ['2'], scheme: 'https', host: 'example.wpengine.com' },
  ],
  [
    'https://example.wpengine.com/2024/05/a-post/',
    'post',
    { post: ['2024', '05', 'a-post'], scheme: 'https', host: 'example.wpengine.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://wpengine.com/',
  'https://a.b.wpengine.com/',
  'https://www.wpengine.com',
  'https://example.wordpress.com/',
]

describe('wpengine', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(wpengine, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(wpengine.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(wpengine, [value, key, params], true)
    })
  })
})
