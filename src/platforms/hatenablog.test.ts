import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { hatenablog } from './hatenablog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.hatenablog.com/rss', { key: 'hatenablog:posts', format: 'rss' }],
  ['http://alice.hatenablog.com/rss', { key: 'hatenablog:posts', format: 'rss' }],
  ['https://alice.hatenablog.com/feed', { key: 'hatenablog:posts', format: 'atom' }],
  ['https://alice.hateblo.jp/feed', { key: 'hatenablog:posts', format: 'atom' }],
  ['https://alice.hatenadiary.com/rss', { key: 'hatenablog:posts', format: 'rss' }],
  ['https://alice.hatenadiary.org/feed', { key: 'hatenablog:posts', format: 'atom' }],
  [
    'https://alice.hatenablog.com/rss/category/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B',
    { key: 'hatenablog:category', format: 'rss' },
  ],
  [
    'https://bob.hatenablog.com/feed/category/%E3%81%8A%E7%B1%B3',
    { key: 'hatenablog:category', format: 'atom' },
  ],
  [
    'https://carol.hatenablog.jp/rss/category/Newtonsoft.Json',
    { key: 'hatenablog:category', format: 'rss' },
  ],
  ['https://dave.hatenablog.com/rss/author/dave', { key: 'hatenablog:author', format: 'rss' }],
  [
    'https://erin.hatenablog.com/feed/author/erin-editors',
    { key: 'hatenablog:author', format: 'atom' },
  ],
  [
    'https://frank-notes.hatenadiary.jp/rss/author/frank',
    { key: 'hatenablog:author', format: 'rss' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.hatenablog.com/rss/', { key: 'hatenablog:posts', format: 'rss' }],
]

const feedMainUrls = [
  'https://alice.hatenablog.com/rss',
  'http://alice.hatenablog.com/rss',
  'https://alice.hatenablog.com/feed',
  'https://alice.hateblo.jp/feed',
  'https://bob.hatenablog.com/feed/category/%E3%81%8A%E7%B1%B3',
  'https://dave.hatenablog.com/rss/author/dave',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.hatenablog.com/rss/', 'https://alice.hatenablog.com/rss'],
]

const feedLeftAloneUrls = [
  'https://grace.hatenablog.com/entry/category/css/collapse-list',
  'https://example.com/rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.hatenablog.com/archive/category/tech',
    'category',
    { host: 'example.hatenablog.com', category: 'tech', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/archive/author/jane',
    'author',
    { host: 'example.hatenablog.com', author: 'jane', scheme: 'https' },
  ],
  [
    'https://grace.hatenablog.com/entry/category/css/collapse-list',
    'blog',
    {
      host: 'grace.hatenablog.com',
      scheme: 'https',
    },
  ],
  [
    'https://heidi.hatenablog.jp/entry/archive/category/list',
    'blog',
    {
      host: 'heidi.hatenablog.jp',
      scheme: 'https',
    },
  ],
  [
    'https://example.hatenablog.com/entry/2024/01/01',
    'blog',
    { host: 'example.hatenablog.com', scheme: 'https' },
  ],
  ['https://example.hatenablog.com', 'blog', { host: 'example.hatenablog.com', scheme: 'https' }],
  ['https://example.hatenablog.jp', 'blog', { host: 'example.hatenablog.jp', scheme: 'https' }],
  ['https://example.hateblo.jp', 'blog', { host: 'example.hateblo.jp', scheme: 'https' }],
  ['https://example.hatenadiary.com', 'blog', { host: 'example.hatenadiary.com', scheme: 'https' }],
  ['https://example.hatenadiary.jp', 'blog', { host: 'example.hatenadiary.jp', scheme: 'https' }],
  ['https://example.hatenadiary.org', 'blog', { host: 'example.hatenadiary.org', scheme: 'https' }],
  ['http://example.hatenablog.com/', 'blog', { host: 'example.hatenablog.com', scheme: 'http' }],
  [
    'https://example.hatenablog.jp/entry/2024/01/01',
    'blog',
    { host: 'example.hatenablog.jp', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/archive/category/programming',
    'category',
    { host: 'example.hatenablog.com', category: 'programming', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/archive/author/tanaka',
    'author',
    { host: 'example.hatenablog.com', author: 'tanaka', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.hatenablog.com/Archive/category/programming',
    'category',
    { host: 'example.hatenablog.com', category: 'programming', scheme: 'https' },
  ],
  [
    'https://example.hatenablog.com/Archive/author/tanaka',
    'author',
    { host: 'example.hatenablog.com', author: 'tanaka', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.hatenablog.com',
  'https://hatenablog.com',
  'https://www.hatenablog.com',
  'https://hatenablog.jp',
  'https://hateblo.jp',
  'https://hatenadiary.com',
  'https://example.com',
  'not-a-url',
]

describe('hatenablog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = hatenablog.feeds.readUrl(value)

      expect(hatenablog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a category page', () => {
      const value =
        'https://alice.hatenablog.com/archive/category/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an entry whose slug starts with category', () => {
      const value = 'https://grace.hatenablog.com/entry/category/css/collapse-list'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.hatenablog.com/'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed two segments deep', () => {
      const value = 'https://alice.hatenablog.com/rss/category/tech/rails'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed section no row lists', () => {
      const value = 'https://alice.hatenablog.com/rss/tag/tech'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.hatenablog.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://hatenablog.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.hatenablog.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a Hatena domain the table does not list', () => {
      const value = 'https://alice.hatena.ne.jp/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(hatenablog.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the blog an entry page is on', () => {
      const value = 'https://alice.hatenablog.com/entry/2024/01/01/hello'
      const params = {}
      const expected = 'https://alice.hatenablog.com/rss'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a blog', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = {}
      const expected = 'https://alice.hatenablog.com/feed'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should encode a non-ASCII category in the RSS category feed', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { category: 'お米' }
      const expected = 'https://alice.hatenablog.com/rss/category/%E3%81%8A%E7%B1%B3'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep a percent-encoded category encoded once', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { category: '%E3%81%8A%E7%B1%B3' }
      const expected = 'https://alice.hatenablog.com/rss/category/%E3%81%8A%E7%B1%B3'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep a dot in the category of the Atom category feed', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { category: 'Newtonsoft.Json' }
      const expected = 'https://alice.hatenablog.com/feed/category/Newtonsoft.Json'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of an author', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { author: 'dave' }
      const expected = 'https://alice.hatenablog.com/rss/author/dave'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('author', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of an author', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { author: 'erin-editors' }
      const expected = 'https://alice.hatenablog.com/feed/author/erin-editors'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('author', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.hatenablog.com/'
      const params = {}
      const expected = 'http://alice.hatenablog.com/rss'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build on the hateblo.jp domain of a blog', () => {
      const value = 'https://alice.hateblo.jp/'
      const params = {}
      const expected = 'https://alice.hateblo.jp/feed'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build on the hatenadiary.org domain of a blog', () => {
      const value = 'https://alice.hatenadiary.org/'
      const params = {}
      const expected = 'https://alice.hatenadiary.org/rss'
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = {}
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(hatenablog.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of an author with its hint', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { author: 'dave' }
      const expected: FeedEntry = {
        uri: 'https://alice.hatenablog.com/rss/author/dave',
        hint: { key: 'hatenablog:author', format: 'rss' },
      }
      const pageFeeds = hatenablog.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('author', { values: params, format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = hatenablog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hatenablog])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [hatenablog])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = hatenablog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hatenablog])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [hatenablog])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = hatenablog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hatenablog.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.hatenablog.com/Archive/category/tech'
      const page = hatenablog.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = hatenablog.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
