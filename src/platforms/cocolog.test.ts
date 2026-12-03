import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { cocolog } from './cocolog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.cocolog-nifty.com/blog/atom.xml', { key: 'cocolog:posts', format: 'atom' }],
  ['https://example.cocolog-nifty.com/blog/index.rdf', { key: 'cocolog:posts', format: 'rdf' }],
  ['https://example.cocolog-nifty.com/blog/rss.xml', { key: 'cocolog:posts', format: 'rss' }],
  ['http://example.cocolog-nifty.com/blog/index.rdf', { key: 'cocolog:posts', format: 'rdf' }],
  [
    'https://example.cocolog-nifty.com/blog/comment-index.rdf',
    { key: 'cocolog:comments', format: 'rdf' },
  ],
  [
    'https://example.cocolog-nifty.com/blog/comments.xml',
    { key: 'cocolog:comments', format: 'rss' },
  ],
  [
    'http://example.cocolog-nifty.com/blog/comment-index.rdf',
    { key: 'cocolog:comments', format: 'rdf' },
  ],
  ['http://alice.moe-nifty.com/diary/index.rdf', { key: 'cocolog:posts', format: 'rdf' }],
  ['https://alice.moe-nifty.com/diary/rss.xml', { key: 'cocolog:posts', format: 'rss' }],
  ['http://example.air-nifty.com/blog/atom.xml', { key: 'cocolog:posts', format: 'atom' }],
  ['http://example.cocolog-tnc.com/blog/atom.xml', { key: 'cocolog:posts', format: 'atom' }],
  ['http://example.cocolog-wbs.com/blog/atom.xml', { key: 'cocolog:posts', format: 'atom' }],
  ['http://example.tea-nifty.com/blog/atom.xml', { key: 'cocolog:posts', format: 'atom' }],
  ['http://example.txt-nifty.com/blog/atom.xml', { key: 'cocolog:posts', format: 'atom' }],
  ['http://example.way-nifty.com/blog/atom.xml', { key: 'cocolog:posts', format: 'atom' }],
]

const feedMainUrls = [
  'https://example.cocolog-nifty.com/blog/atom.xml',
  'http://example.cocolog-nifty.com/blog/index.rdf',
  'https://alice.moe-nifty.com/diary/rss.xml',
  'http://example.cocolog-nifty.com/blog/comment-index.rdf',
  'https://example.cocolog-nifty.com/blog/comments.xml',
]

const feedLeftAloneUrls = [
  'https://example.cocolog-nifty.com/blog/',
  'https://example.com/blog/atom.xml',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.cocolog-nifty.com/blog/',
    'blog',
    { host: 'example.cocolog-nifty.com', blog: 'blog', scheme: 'https' },
  ],
  [
    'https://example.cocolog-nifty.com/blog/2024/01/post-1a2b.html',
    'blog',
    {
      host: 'example.cocolog-nifty.com',
      blog: 'blog',
      scheme: 'https',
    },
  ],
  [
    'http://example.air-nifty.com/consulting/cat12345/index.html',
    'blog',
    {
      host: 'example.air-nifty.com',
      blog: 'consulting',
      scheme: 'http',
    },
  ],
  [
    'https://example.cocolog-nifty.com/',
    'home',
    { host: 'example.cocolog-nifty.com', scheme: 'https' },
  ],
  [
    'https://example.cocolog-nifty.com/.shared/js/ax.js',
    'home',
    { host: 'example.cocolog-nifty.com', scheme: 'https' },
  ],
  [
    'https://example.cocolog-nifty.com/about.html',
    'home',
    { host: 'example.cocolog-nifty.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.cocolog-nifty.com/blog/',
  'https://app.f.cocolog-nifty.com/t/rsd/335263',
  'https://cocolog-nifty.com/blog/',
  'https://example.com/blog/',
  'not-a-url',
]

describe('cocolog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = cocolog.feeds.readUrl(value)

      expect(cocolog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.cocolog-nifty.com/blog/2024/01/post-1a2b.html'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://example.cocolog-nifty.com/blog/'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file on the root of an account', () => {
      const value = 'https://example.cocolog-nifty.com/atom.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a second segment', () => {
      const value = 'https://example.cocolog-nifty.com/blog/2024/atom.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file no row names', () => {
      const value = 'https://example.cocolog-nifty.com/blog/index.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a service host', () => {
      const value = 'https://app.f.cocolog-nifty.com/t/atom.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.cocolog-nifty.com/blog/atom.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://cocolog-nifty.com/blog/atom.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/blog/atom.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file under the shared assets', () => {
      const value = 'https://example.cocolog-nifty.com/.shared/atom.xml'

      expect(cocolog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom posts feed of a blog', () => {
      const value = 'https://example.cocolog-nifty.com/consulting/2024/01/post-1a2b.html'
      const params = { blog: 'consulting' }
      const expected = 'https://example.cocolog-nifty.com/consulting/atom.xml'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF posts feed of a blog', () => {
      const value = 'https://example.cocolog-nifty.com/consulting/2024/01/post-1a2b.html'
      const params = { blog: 'consulting' }
      const expected = 'https://example.cocolog-nifty.com/consulting/index.rdf'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS posts feed of a blog', () => {
      const value = 'https://example.cocolog-nifty.com/consulting/2024/01/post-1a2b.html'
      const params = { blog: 'consulting' }
      const expected = 'https://example.cocolog-nifty.com/consulting/rss.xml'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the RDF comments feed of a blog', () => {
      const value = 'https://example.cocolog-nifty.com/consulting/2024/01/post-1a2b.html'
      const params = { blog: 'consulting' }
      const expected = 'https://example.cocolog-nifty.com/consulting/comment-index.rdf'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS comments feed of a blog', () => {
      const value = 'https://example.cocolog-nifty.com/consulting/2024/01/post-1a2b.html'
      const params = { blog: 'consulting' }
      const expected = 'https://example.cocolog-nifty.com/consulting/comments.xml'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://example.cocolog-nifty.com/consulting/'
      const params = { blog: 'consulting' }
      const expected = 'http://example.cocolog-nifty.com/consulting/atom.xml'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed of a blog on another domain', () => {
      const value = 'http://alice.moe-nifty.com/diary/'
      const params = { blog: 'diary' }
      const expected = 'http://alice.moe-nifty.com/diary/index.rdf'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should encode a space in a blog path', () => {
      const value = 'https://example.cocolog-nifty.com/'
      const params = { blog: 'my blog' }
      const expected = 'https://example.cocolog-nifty.com/my%20blog/atom.xml'
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the posts feed of a blog path with a dot', () => {
      const value = 'https://example.cocolog-nifty.com/.shared/'
      const params = { blog: '.shared' }
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a blog', () => {
      const value = 'https://example.cocolog-nifty.com/'
      const params = {}
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { blog: 'consulting' }

      expect(cocolog.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RDF comments feed of a blog with its hint', () => {
      const value = 'https://example.cocolog-nifty.com/consulting/'
      const params = { blog: 'consulting' }
      const expected: FeedEntry = {
        uri: 'https://example.cocolog-nifty.com/consulting/comment-index.rdf',
        hint: { key: 'cocolog:comments', format: 'rdf' },
      }
      const pageFeeds = cocolog.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('comments', { values: params, format: 'rdf' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = cocolog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [cocolog])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [cocolog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = cocolog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(cocolog.pages.readUrl(value)).toBeUndefined()
    })
  })
})
