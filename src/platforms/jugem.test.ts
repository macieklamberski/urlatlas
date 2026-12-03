import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { jugem } from './jugem.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.jugem.jp/?mode=rss', { key: 'jugem:posts', format: 'rdf' }],
  ['http://alice.jugem.cc/?mode=rss', { key: 'jugem:posts', format: 'rdf' }],
  ['https://alice.jugem.jp/index.rdf', { key: 'jugem:posts', format: 'rdf' }],
  ['https://alice.jugem.jp/?mode=atom', { key: 'jugem:posts', format: 'atom' }],
  ['http://alice.jugem.jp/?mode=atom', { key: 'jugem:posts', format: 'atom' }],
  ['https://alice.jugem.cc/?mode=atom', { key: 'jugem:posts', format: 'atom' }],
  ['https://alice.jugem.jp/atom.xml', { key: 'jugem:posts', format: 'atom' }],
  ['http://alice.jugem.jp/atom.xml', { key: 'jugem:posts', format: 'atom' }],
  ['http://jugem.jp/theme/c12/3456/rss', { key: 'jugem:theme', format: 'rdf' }],
  ['https://jugem.jp/theme/c12/3456/rss', { key: 'jugem:theme', format: 'rdf' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.jugem.jp/index.rdf', 'https://alice.jugem.jp/?mode=rss'],
  ['https://alice.jugem.jp/atom.xml', 'https://alice.jugem.jp/?mode=atom'],
  ['http://alice.jugem.jp/atom.xml', 'http://alice.jugem.jp/?mode=atom'],
]

const feedMainUrls = [
  'https://alice.jugem.jp/?mode=rss',
  'http://alice.jugem.cc/?mode=rss',
  'https://alice.jugem.jp/?mode=atom',
  'http://jugem.jp/theme/c12/3456/rss',
]

const feedLeftAloneUrls = ['https://alice.jugem.jp/?eid=123', 'http://blog.example.com/index.rdf']

const pageCases: Array<PageCase> = [
  ['https://myblog.jugem.jp/', 'blog', { blog: 'myblog', domain: 'jugem.jp', scheme: 'https' }],
  ['https://myblog.jugem.cc/', 'blog', { blog: 'myblog', domain: 'jugem.cc', scheme: 'https' }],
  ['http://jugem.jp/theme/c12/3456/', 'theme', { category: 'c12', theme: '3456' }],
  ['https://alice.jugem.jp', 'blog', { blog: 'alice', domain: 'jugem.jp', scheme: 'https' }],
  [
    'https://alice.jugem.jp/?eid=123',
    'blog',
    { blog: 'alice', domain: 'jugem.jp', scheme: 'https' },
  ],
  ['https://alice.jugem.cc', 'blog', { blog: 'alice', domain: 'jugem.cc', scheme: 'https' }],
  ['https://alice.jugem.jp/?cid=3', 'blog', { blog: 'alice', domain: 'jugem.jp', scheme: 'https' }],
  ['https://jugem.jp/theme/c12/3456/', 'theme', { category: 'c12', theme: '3456' }],
  ['https://jugem.jp/', 'portal', { scheme: 'https' }],
  ['http://jugem.jp/theme/12/3456/', 'portal', { scheme: 'http' }],
  ['https://jugem.jp', 'portal', { scheme: 'https' }],
  [
    'https://alice.jugem.jp/index.rdf',
    'blog',
    { blog: 'alice', domain: 'jugem.jp', scheme: 'https' },
  ],
  ['https://imaging.jugem.jp/portal/img/favicon.ico', 'asset', { scheme: 'https' }],
  ['http://imaging.jugem.jp/template/js/cookie.js', 'asset', { scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.jugem.jp/', 'portal', { scheme: 'https' }],
  ['https://www.jugem.jp', 'portal', { scheme: 'https' }],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com', 'blog', { scheme: 'https', host: 'example.com' }],
  ['http://blog.example.com/', 'blog', { scheme: 'http', host: 'blog.example.com' }],
  ['http://blog.example.com/?eid=1029', 'blog', { scheme: 'http', host: 'blog.example.com' }],
  ['https://example.com/favicon.ico', 'blog', { scheme: 'https', host: 'example.com' }],
]

const refusedPageValues: Array<string> = [
  'http://blog.example.com/',
  'https://blog.alice.jugem.jp',
  'https://example.com',
  'http://blog.example.com/?eid=1029',
  'not-a-url',
]

describe('jugem', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = jugem.feeds.readUrl(value)

      expect(jugem.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a theme page', () => {
      const value = 'http://jugem.jp/theme/c12/3456/'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a theme feed path on a blog', () => {
      const value = 'http://alice.jugem.jp/theme/c12/3456/rss'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://alice.jugem.jp/?eid=123'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.jugem.jp/'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a mode no row lists', () => {
      const value = 'https://alice.jugem.jp/?mode=rss2'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the apex portal', () => {
      const value = 'https://jugem.jp/?mode=rss'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on the www portal', () => {
      const value = 'https://www.jugem.jp/?mode=atom'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on a nested subdomain', () => {
      const value = 'https://blog.alice.jugem.jp/?mode=rss'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed query on a custom domain', () => {
      const value = 'http://blog.example.com/?mode=rss'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an index.rdf on a custom domain', () => {
      const value = 'http://blog.example.com/index.rdf'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the theme category', () => {
      const value = 'http://jugem.jp/theme/hobby/3456/rss'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the theme id', () => {
      const value = 'http://jugem.jp/theme/c12/cooking/rss'

      expect(jugem.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 1.0 feed of the blog a post page is on', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected = 'https://alice.jugem.jp/?mode=rss'
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom feed of the blog a post page is on', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected = 'https://alice.jugem.jp/?mode=atom'
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http blog on jugem.cc', () => {
      const value = 'http://alice.jugem.cc/'
      const expected = 'http://alice.jugem.cc/?mode=rss'
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rdf' })).toBe(expected)
    })

    it('should build the RSS 1.0 feed of a blog on a custom domain', () => {
      const value = 'http://blog.example.com/'
      const expected = 'http://blog.example.com/?mode=rss'
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom feed of a blog on a custom domain', () => {
      const value = 'http://blog.example.com/'
      const expected = 'http://blog.example.com/?mode=atom'
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a theme', () => {
      const value = {
        category: 'c12',
        theme: '3456',
      }
      const expected = 'http://jugem.jp/theme/c12/3456/rss'

      expect(jugem.feeds.getFeedUrl('theme', { values: value })).toBe(expected)
    })

    it('should build the theme feed over http for a theme page over https', () => {
      const value = 'https://jugem.jp/theme/c12/3456/'
      const params = {
        category: 'c12',
        theme: '3456',
      }
      const expected = 'http://jugem.jp/theme/c12/3456/rss'
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('theme', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should return undefined for the theme feed of a word in place of the category', () => {
      const value = {
        category: 'hobby',
        theme: '3456',
      }

      expect(jugem.feeds.getFeedUrl('theme', { values: value })).toBeUndefined()
    })

    it('should return undefined for the theme feed of a word in place of the theme id', () => {
      const value = {
        category: 'c12',
        theme: 'cooking',
      }

      expect(jugem.feeds.getFeedUrl('theme', { values: value })).toBeUndefined()
    })

    it('should return undefined for the theme feed without a theme', () => {
      const value = { category: 'c12' }

      expect(jugem.feeds.getFeedUrl('theme', { values: value })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(jugem.feeds.getFeedUrl('posts', { values: value, format: 'rdf' })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS 1.0 feed under ?mode=rss and at /index.rdf', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected: FeedSpellings = {
        uri: ['https://alice.jugem.jp/?mode=rss', 'https://alice.jugem.jp/index.rdf'],
        hint: {
          key: 'jugem:posts',
          format: 'rdf',
        },
      }
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'rdf' })).toEqual(expected)
    })

    it('should return the Atom feed under ?mode=atom and at /atom.xml', () => {
      const value = 'https://alice.jugem.jp/?eid=123'
      const expected: FeedSpellings = {
        uri: ['https://alice.jugem.jp/?mode=atom', 'https://alice.jugem.jp/atom.xml'],
        hint: {
          key: 'jugem:posts',
          format: 'atom',
        },
      }
      const pageFeeds = jugem.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = jugem.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [jugem])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = jugem.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [jugem])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [jugem])).toBeUndefined()
    })

    it('should return undefined for a theme feed over https with a word as its category', () => {
      const value = 'https://jugem.jp/theme/hobby/3456/rss'

      expect(getMainFeedUrl(value, [jugem])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = jugem.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = jugem.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(jugem.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = jugem.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
