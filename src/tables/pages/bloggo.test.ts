import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { bloggo } from './bloggo.js'

const pageCases: Array<PageCase> = [
  ['https://alice.bloggo.nu/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
  [
    'https://alice.bloggo.nu/Min-forsta-resa',
    'post',
    { host: 'alice.bloggo.nu', slug: 'Min-forsta-resa', scheme: 'https' },
  ],
  ['https://alice.bloggo.nu/category/resa/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
  ['https://alice.bloggo.nu/2024/01/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
  ['http://alice.bloggo.nu/', 'blog', { host: 'alice.bloggo.nu', scheme: 'http' }],
  ['https://alice.bloggo.nu/feed/', 'blog', { scheme: 'https', host: 'alice.bloggo.nu' }],
  [
    'https://alice.bloggo.nu/min-forsta-resa/feed/',
    'post',
    { slug: 'min-forsta-resa', scheme: 'https', host: 'alice.bloggo.nu' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.bloggo.nu/Min-forsta-resa/',
    'post',
    { host: 'alice.bloggo.nu', slug: 'Min-forsta-resa', scheme: 'https' },
  ],
  ['https://alice.bloggo.nu/about/', 'blog', { host: 'alice.bloggo.nu', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://www.bloggo.nu/',
  'https://blog.alice.bloggo.nu/',
  'https://bloggo.nu/',
  'https://example.com/Min-forsta-resa/',
  'https://example.com/',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://dave.bloggo.nu/feed/', 'https://dave.bloggo.nu/'],
  ['https://dave.bloggo.nu/about/feed/', 'https://dave.bloggo.nu/'],
]

describe('bloggo', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(bloggo, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://alice.bloggo.nu/About'
    const page = bloggo.readUrl(value)

    expect(page?.key).toBe('blog')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bloggo, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bloggo.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bloggo, [value, key, params], true)
    })
  })
})
