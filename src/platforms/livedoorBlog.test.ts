import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectRead } from './cases.js'
import { livedoorBlog } from './livedoorBlog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://alice.blog.jp/archives/cat_601340.xml',
    { key: 'livedoor-blog:category', format: 'rdf' },
  ],
  [
    'https://bob-matome.blog.jp/archives/cat_103964.xml',
    { key: 'livedoor-blog:category', format: 'rdf' },
  ],
  [
    'https://example.livedoor.biz/archives/cat_184845.xml',
    { key: 'livedoor-blog:category', format: 'rdf' },
  ],
  [
    'http://example.doorblog.jp/archives/cat_184845.xml',
    { key: 'livedoor-blog:category', format: 'rdf' },
  ],
  ['https://example.ldblog.jp/index.rdf', { key: 'livedoor-blog:posts', format: 'rdf' }],
  ['http://example.blog.jp/index.rdf', { key: 'livedoor-blog:posts', format: 'rdf' }],
  ['https://example.blog.jp/atom.xml', { key: 'livedoor-blog:posts', format: 'atom' }],
  ['https://example.livedoor.blog/index.rdf', { key: 'livedoor-blog:posts', format: 'rdf' }],
  ['http://blog.livedoor.jp/example/index.rdf', { key: 'livedoor-blog:posts', format: 'rdf' }],
  ['http://blog.livedoor.jp/example/atom.xml', { key: 'livedoor-blog:posts', format: 'atom' }],
  [
    'http://blog.livedoor.jp/example/archives/cat_24573.xml',
    { key: 'livedoor-blog:category', format: 'rdf' },
  ],
]

const feedMainUrls = [
  'http://example.doorblog.jp/archives/cat_184845.xml',
  'http://example.blog.jp/index.rdf',
  'http://blog.livedoor.jp/example/index.rdf',
  'http://blog.livedoor.jp/example/atom.xml',
  'http://blog.livedoor.jp/example/archives/cat_24573.xml',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://blog.livedoor.jp/example/index.rdf', 'http://blog.livedoor.jp/example/index.rdf'],
  ['https://blog.livedoor.jp/example/atom.xml', 'http://blog.livedoor.jp/example/atom.xml'],
  [
    'https://blog.livedoor.jp/example/archives/cat_24573.xml',
    'http://blog.livedoor.jp/example/archives/cat_24573.xml',
  ],
]

const feedLeftAloneUrls = [
  'https://example.blog.jp/archives/cat_184845.html',
  'https://example.com/index.rdf',
]

const pageCases: Array<PageCase> = [
  ['https://example.blog.jp/', 'blog', { blog: 'example', domain: 'blog.jp', scheme: 'https' }],
  [
    'https://example.doorblog.jp/',
    'blog',
    { blog: 'example', domain: 'doorblog.jp', scheme: 'https' },
  ],
  ['https://example.ldblog.jp/', 'blog', { blog: 'example', domain: 'ldblog.jp', scheme: 'https' }],
  [
    'https://example.livedoor.biz/',
    'blog',
    { blog: 'example', domain: 'livedoor.biz', scheme: 'https' },
  ],
  [
    'https://example.livedoor.blog/',
    'blog',
    { blog: 'example', domain: 'livedoor.blog', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/12345678.html',
    'blog',
    { blog: 'example', domain: 'blog.jp', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/cat_184845.html',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/cat_184845.xml',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845', scheme: 'https' },
  ],
  [
    'https://example.blog.jp/archives/cat_184845x.html',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845x', scheme: 'https' },
  ],
  ['http://example.ldblog.jp/', 'blog', { blog: 'example', domain: 'ldblog.jp', scheme: 'http' }],
  ['http://blog.livedoor.jp/example/', 'blog', { blog: 'example' }],
  ['https://blog.livedoor.jp/example/', 'blog', { blog: 'example' }],
  ['http://blog.livedoor.jp/example/archives/12345678.html', 'blog', { blog: 'example' }],
  ['http://blog.livedoor.jp/guide/', 'blog', { blog: 'guide' }],
  [
    'http://blog.livedoor.jp/example/archives/cat_24573.html',
    'category',
    { blog: 'example', category: '24573' },
  ],
  [
    'http://blog.livedoor.jp/example/archives/cat_24573.xml',
    'category',
    { blog: 'example', category: '24573' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.blog.jp/Archives/Cat_184845.html',
    'category',
    { blog: 'example', domain: 'blog.jp', category: '184845', scheme: 'https' },
  ],
  ['http://www.blog.livedoor.jp/example/', 'blog', { blog: 'example' }],
  [
    'http://www.blog.livedoor.jp/example/archives/cat_24573.html',
    'category',
    { blog: 'example', category: '24573' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.blog.jp/',
  'https://blog.jp/',
  'https://www.blog.jp/',
  'https://example.hatenablog.jp/',
  'http://blog.livedoor.jp/',
  'https://livedoor.biz/',
]

describe('livedoorBlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(livedoorBlog, [value, expected], false)
    })

    it('should return undefined for a category page', () => {
      const value = 'https://example.blog.jp/archives/cat_184845.html'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an archive file without the cat_ prefix', () => {
      const value = 'https://example.blog.jp/archives/184845.xml'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home page', () => {
      const value = 'https://example.blog.jp/'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.blog.jp/index.rdf'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'https://blog.jp/index.rdf'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a host ending in blog.jp without the dot', () => {
      const value = 'https://example.hatenablog.jp/atom.xml'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a livedoor domain off the list', () => {
      const value = 'https://example.livedoor.jp/index.rdf'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the shared host without a blog', () => {
      const value = 'http://blog.livedoor.jp/index.rdf'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/index.rdf'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'https://example.blog.jp/archives/cat_news.xml'

      expect(livedoorBlog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a category of the blog a page is on', () => {
      const value = 'https://example.blog.jp/archives/cat_184845.html'
      const params = { category: '184845' }
      const expected = 'https://example.blog.jp/archives/cat_184845.xml'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the RDF posts feed of the blog a page is on', () => {
      const value = 'https://example.blog.jp/'
      const params = {}
      const expected = 'https://example.blog.jp/index.rdf'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'https://example.blog.jp/'
      const params = {}
      const expected = 'https://example.blog.jp/atom.xml'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http blog on livedoor.biz', () => {
      const value = 'http://example.livedoor.biz/'
      const params = {}
      const expected = 'http://example.livedoor.biz/index.rdf'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the RDF posts feed of a blog on the shared host', () => {
      const value = 'http://blog.livedoor.jp/example/'
      const params = { blog: 'example' }
      const expected = 'http://blog.livedoor.jp/example/index.rdf'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom posts feed of a blog on the shared host', () => {
      const value = 'http://blog.livedoor.jp/example/'
      const params = { blog: 'example' }
      const expected = 'http://blog.livedoor.jp/example/atom.xml'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a category of a blog on the shared host', () => {
      const value = 'http://blog.livedoor.jp/example/archives/cat_24573.html'
      const params = {
        blog: 'example',
        category: '24573',
      }
      const expected = 'http://blog.livedoor.jp/example/archives/cat_24573.xml'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the posts feed of a www page on the bare shared host', () => {
      const value = 'http://www.blog.livedoor.jp/example/'
      const params = { blog: 'example' }
      const expected = 'http://blog.livedoor.jp/example/index.rdf'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the posts feed of a tenant blog from the values of its page', () => {
      const value = 'https://example.blog.jp/'
      const params = {
        blog: 'example',
        domain: 'blog.jp',
      }
      const expected = 'https://example.blog.jp/index.rdf'
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should return undefined for the shared host without a blog', () => {
      const value = 'http://blog.livedoor.jp/example/'
      const params = {}
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'https://example.blog.jp/'
      const params = { category: 'news' }
      const pageFeeds = livedoorBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rdf' })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(livedoorBlog, [value, value], false)
    })

    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(livedoorBlog, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [livedoorBlog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(livedoorBlog.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(livedoorBlog.pages.readUrl(value)).toBeUndefined()
    })

    it('should build the category page of a tenant blog from its values', () => {
      const params = {
        scheme: 'https',
        blog: 'example',
        domain: 'blog.jp',
        category: '184845',
      }
      const expected = 'https://example.blog.jp/archives/cat_184845.html'

      expect(livedoorBlog.pages.buildUrl('category', params)).toBe(expected)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.blog.jp/Archives/cat_184845.html'
      const page = livedoorBlog.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(livedoorBlog.pages, [value, key, params], true)
      })
    })
  })
})
