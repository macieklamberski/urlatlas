import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { alloforum } from './alloforum.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.alloforum.com/sample-category-c12-1.html',
    'category',
    {
      scheme: 'https',
      forum: 'example',
      domain: 'alloforum.com',
      slug: 'sample-category',
      categoryId: '12',
      page: '1',
    },
  ],
  [
    'https://example.alloforum.com/sample-topic-t123-1.html',
    'forum',
    { scheme: 'https', forum: 'example', domain: 'alloforum.com' },
  ],
  [
    'http://1234.alloforum.com/',
    'forum',
    { scheme: 'http', forum: '1234', domain: 'alloforum.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.alloforum.com/sample-C12-1.html',
    'category',
    {
      forum: 'example',
      domain: 'alloforum.com',
      slug: 'sample',
      categoryId: '12',
      page: '1',
      scheme: 'https',
    },
  ],
  [
    'https://example.alloforum.com/sample-category-C12-sample-board-S34-1.html',
    'subcategory',
    {
      forum: 'example',
      domain: 'alloforum.com',
      slug: 'sample-category',
      categoryId: '12',
      subcategorySlug: 'sample-board',
      subcategoryId: '34',
      page: '1',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.alloforum.com/',
  'https://alloforum.com/',
  'https://www.alloforum.com/',
  'https://example.notalloforum.com/',
]

describe('alloforum', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.alloforum.com/sample-C12-1.html'
    const page = alloforum.readUrl(value)

    expect(page?.key).toBe('category')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(alloforum, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(alloforum.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(alloforum, [value, key, params], true)
    })
  })
})
