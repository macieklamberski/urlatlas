import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { squarespace } from './squarespace.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/blog/category/C%2B%2B',
    'category',
    {
      collection: 'blog',
      category: 'C++',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/resources/category/Bible+Talks',
    'category',
    {
      collection: 'resources',
      category: 'Bible Talks',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/blog/tag/new+music/',
    'tag',
    {
      collection: 'blog',
      tag: 'new music',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/blog',
    'collection',
    { collection: 'blog', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/a-post',
    'collection',
    { collection: 'blog', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/category/Bible%20Talks',
    'category',
    { collection: 'blog', category: 'Bible Talks', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog?category=News',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/tag/travel',
    'tag',
    { collection: 'blog', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog?tag=travel',
    'tag',
    { collection: 'blog', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/tag/travel?category=News',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog?category=News&tag=travel',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/category',
    'collection',
    { collection: 'blog', scheme: 'https', host: 'example.com' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/blog/Category/News/',
    'category',
    { collection: 'blog', category: 'News', scheme: 'https', host: 'example.com' },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com/?category=News',
]

describe('squarespace', () => {
  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(squarespace, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedAnyHostPageValues)('should return undefined for %s on any host', (value) => {
    const options = { isAnyHost: true }

    expect(squarespace.readUrl(value, options)).toBeUndefined()
  })

  it('should read a tag page of a squarespace.com site', () => {
    const value = 'https://alice.squarespace.com/blog?tag=travel'
    const expected = {
      collection: 'blog',
      tag: 'travel',
      scheme: 'https',
      host: 'alice.squarespace.com',
    }
    const page = squarespace.readUrl(value)

    expect(page?.values).toEqual(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(squarespace, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
