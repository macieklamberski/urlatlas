import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { hubspot } from './hubspot.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/blog/author/alice',
    'author',
    { scheme: 'https', host: 'example.com', base: ['blog'], name: 'alice' },
  ],
  [
    'https://example.com/author/alice',
    'author',
    { scheme: 'https', host: 'example.com', name: 'alice' },
  ],
  [
    'https://example.com/blog/tag/product-news/page/2',
    'tag',
    { scheme: 'https', host: 'example.com', base: ['blog'], name: 'product-news' },
  ],
  [
    'https://example.com/blog/topic/product-news',
    'tag',
    { scheme: 'https', host: 'example.com', base: ['blog'], topic: 'product-news' },
  ],
  [
    'https://example.com/blog/launch-day',
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'blog' },
  ],
  ['https://example.com/', 'blog', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/rss.xml', 'blog', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/rss.xml',
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'blog' },
  ],
]

const rootFeedPageCases: Array<PageCase> = [
  ['https://12345.hs-sites.com/rss.xml', 'blog', { scheme: 'https', host: '12345.hs-sites.com' }],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/news/blog/launch-day',
    'blog',
    { scheme: 'https', host: 'example.com', base: ['news', 'blog'] },
  ],
  [
    'https://example.com/news/blog/',
    'blog',
    { scheme: 'https', host: 'example.com', base: ['news', 'blog'] },
  ],
  [
    'https://example.com/news/blog/author/alice',
    'author',
    { scheme: 'https', host: 'example.com', base: ['news', 'blog'], name: 'alice' },
  ],
]

const refusedRootPageValues: Array<string> = ['https://example.com/about/author/alice']

describe('hubspot', () => {
  it('should write the feed of a root blog as the blog', () => {
    const value = 'https://12345.hs-sites.com/rss.xml'
    const expected = 'https://12345.hs-sites.com/'

    expect(hubspot.getMainUrl(value)).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/blog/Topic/news'
    const options = { isAnyHost: true }
    const expected = 'tag'
    const page = hubspot.readUrl(value, options)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(hubspot, [value, key, params], false, { isAnyHost: true })
  })

  it.each(rootFeedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(hubspot, [value, key, params], false)
  })

  it.each(rootPageCases)(
    'should read %s under its blog root as the %s page',
    (value, key, params) => {
      expectRead(hubspot, [value, key, params], false, {
        isAnyHost: true,
        base: '/news/blog',
      })
    },
  )

  it.each(refusedRootPageValues)('should return undefined under the blog root for %s', (value) => {
    const options = {
      isAnyHost: true,
      base: '/news/blog',
    }

    expect(hubspot.readUrl(value, options)).toBeUndefined()
  })
})
