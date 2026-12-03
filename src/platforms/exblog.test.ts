import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { exblog } from './exblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.exblog.jp/index.xml', { key: 'exblog:posts', format: 'rss' }],
  ['https://example.exblog.jp/atom.xml', { key: 'exblog:posts', format: 'atom' }],
  ['http://example.exblog.jp/index.xml', { key: 'exblog:posts', format: 'rss' }],
  ['http://example.exblog.jp/atom.xml', { key: 'exblog:posts', format: 'atom' }],
  ['https://example.exblog.jp/i12/index.xml', { key: 'exblog:category', format: 'rss' }],
  ['https://example.exblog.jp/i12/atom.xml', { key: 'exblog:category', format: 'atom' }],
  ['http://example.exblog.jp/i12/index.xml', { key: 'exblog:category', format: 'rss' }],
  ['http://example.exblog.jp/i12/atom.xml', { key: 'exblog:category', format: 'atom' }],
]

const feedMainUrls = [
  'https://example.exblog.jp/index.xml',
  'http://example.exblog.jp/index.xml',
  'https://example.exblog.jp/atom.xml',
  'https://example.exblog.jp/i12/index.xml',
  'http://example.exblog.jp/i12/atom.xml',
]

const feedLeftAloneUrls = [
  'https://example.exblog.jp/i12/',
  'https://www.exblog.jp/index.xml',
  'https://example.com/index.xml',
]

const pageCases: Array<PageCase> = [
  ['https://example.exblog.jp', 'blog', { blog: 'example', domain: 'exblog.jp', scheme: 'https' }],
  [
    'https://example.exblog.jp/30123456/',
    'blog',
    { blog: 'example', domain: 'exblog.jp', scheme: 'https' },
  ],
  [
    'https://example.exblog.jp/i2',
    'category',
    { blog: 'example', domain: 'exblog.jp', category: '2', scheme: 'https' },
  ],
  [
    'https://example.exblog.jp/i2/',
    'category',
    { blog: 'example', domain: 'exblog.jp', category: '2', scheme: 'https' },
  ],
  [
    'https://example.exblog.jp/i2x/',
    'blog',
    { blog: 'example', domain: 'exblog.jp', scheme: 'https' },
  ],
  ['http://example.exblog.jp/', 'blog', { blog: 'example', domain: 'exblog.jp', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.exblog.jp/I2',
    'category',
    { blog: 'example', domain: 'exblog.jp', category: '2', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.exblog.jp/',
  'https://exblog.jp/',
  'https://blog.example.exblog.jp/',
  'https://example.com/',
  'not-a-url',
]

describe('exblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = exblog.feeds.readUrl(value)

      expect(exblog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a category page', () => {
      const value = 'https://example.exblog.jp/i12/'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.exblog.jp/30123456/'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://example.exblog.jp/'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed without a category id', () => {
      const value = 'https://example.exblog.jp/i/index.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the category id', () => {
      const value = 'https://example.exblog.jp/index/index.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a segment without the i prefix', () => {
      const value = 'https://example.exblog.jp/12/index.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file below a category', () => {
      const value = 'https://example.exblog.jp/i12/rss.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the portal', () => {
      const value = 'https://www.exblog.jp/index.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://exblog.jp/index.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.exblog.jp/index.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/index.xml'

      expect(exblog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the blog a page is on', () => {
      const value = 'https://example.exblog.jp/30123456/'
      const params = {}
      const expected = 'https://example.exblog.jp/index.xml'
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'https://example.exblog.jp/30123456/'
      const params = {}
      const expected = 'https://example.exblog.jp/atom.xml'
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a category', () => {
      const value = 'https://example.exblog.jp/i12/'
      const params = { category: '12' }
      const expected = 'https://example.exblog.jp/i12/index.xml'
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = 'https://example.exblog.jp/i12/'
      const params = { category: '12' }
      const expected = 'https://example.exblog.jp/i12/atom.xml'
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://example.exblog.jp/'
      const params = { category: '12' }
      const expected = 'http://example.exblog.jp/i12/atom.xml'
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should write the scheme given over the scheme of the page', () => {
      const value = 'https://example.exblog.jp/'
      const params = { scheme: 'http' }
      const expected = 'http://example.exblog.jp/index.xml'
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the category feed of a word in place of the category id', () => {
      const value = 'https://example.exblog.jp/'
      const params = { category: 'ndex' }
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the category feed without a category', () => {
      const value = 'https://example.exblog.jp/'
      const params = {}
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(exblog.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a category with its hint', () => {
      const value = 'https://example.exblog.jp/i12/'
      const params = { category: '12' }
      const expected: FeedEntry = {
        uri: 'https://example.exblog.jp/i12/atom.xml',
        hint: { key: 'exblog:category', format: 'atom' },
      }
      const pageFeeds = exblog.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('category', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = exblog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [exblog])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [exblog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = exblog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(exblog.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.exblog.jp/I2'
      const page = exblog.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = exblog.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
