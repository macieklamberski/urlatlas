import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { shopify } from './shopify.js'

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/blogs/news',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news/a-post',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/en-us/blogs/news/a-post',
    'blog',
    { locale: 'en-us', handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/zh-hant-hk/blogs/videos/a-post',
    'blog',
    { locale: 'zh-hant-hk', handle: 'videos', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/journal/a-post',
    'blog',
    { handle: 'journal', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news.atom',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/en-us/blogs/news.atom',
    'blog',
    { locale: 'en-us', handle: 'news', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news/tagged/travel',
    'blog-tag',
    { handle: 'news', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/news/tagged/travel.atom',
    'blog-tag',
    { handle: 'news', tag: 'travel', scheme: 'https', host: 'example.com' },
  ],
  [
    'http://example.myshopify.com/fr/blogs/news.atom',
    'blog',
    { locale: 'fr', handle: 'news', scheme: 'http', host: 'example.myshopify.com' },
  ],
  [
    'https://example.com/fil/blogs/news',
    'blog',
    { locale: 'fil', handle: 'news', scheme: 'https', host: 'example.com' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.com/Blogs/news',
    'blog',
    { handle: 'news', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com/products/shoes',
  'https://example.com/collections/shoes.atom',
  'https://example.myshopify.com/en-us/collections/all/blue.atom',
  'https://example.com/xx/blogs/news',
  'https://example.com/blogs/.atom',
  'https://example.com/blogs',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.myshopify.com/blogs/news.atom', 'https://example.myshopify.com/blogs/news'],
  [
    'https://example.myshopify.com/fr/blogs/news.atom',
    'https://example.myshopify.com/fr/blogs/news',
  ],
  [
    'https://example.myshopify.com/blogs/news/tagged/travel.atom',
    'https://example.myshopify.com/blogs/news/tagged/travel',
  ],
  [
    'https://example.myshopify.com/fr/blogs/news/tagged/travel.atom',
    'https://example.myshopify.com/fr/blogs/news/tagged/travel',
  ],
]

describe('shopify', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(shopify, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.myshopify.com/Blogs/news'
    const page = shopify.readUrl(value)

    expect(page?.key).toBe('blog')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(shopify, [value, key, params], false, { base: [] })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { base: [] }

    expect(shopify.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(shopify, [value, key, params], true, { base: [] })
      },
    )
  })
})
