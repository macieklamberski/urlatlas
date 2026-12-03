import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { viabloga } from './viabloga.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.viabloga.com/index.xml', { key: 'viabloga:posts', format: 'rss' }],
  ['http://alice.viabloga.com/atom.xml', { key: 'viabloga:posts', format: 'atom' }],
  ['http://alice.viabloga.com/atom', { key: 'viabloga:posts', format: 'atom' }],
  ['http://alice.viabloga.com/index.rdf', { key: 'viabloga:posts', format: 'rdf' }],
  ['http://alice.viabloga.com/comments.xml', { key: 'viabloga:comments', format: 'rss' }],
  ['http://alice.viabloga.com/wiki.rdf', { key: 'viabloga:wiki', format: 'rdf' }],
  ['https://alice.viabloga.com/wiki.rdf', { key: 'viabloga:wiki', format: 'rdf' }],
  ['http://alice.viabloga.com/cinema.xml', { key: 'viabloga:category', format: 'rss' }],
  ['http://alice.viabloga.com/cinema_full.xml', { key: 'viabloga:category', format: 'rss' }],
  ['https://alice.viabloga.com/cinema_full.xml', { key: 'viabloga:category', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://alice.viabloga.com/atom', 'http://alice.viabloga.com/atom.xml'],
  ['https://alice.viabloga.com/atom', 'https://alice.viabloga.com/atom.xml'],
]

const feedMainUrls = [
  'http://alice.viabloga.com/index.xml',
  'http://alice.viabloga.com/atom.xml',
  'http://alice.viabloga.com/index.rdf',
  'http://alice.viabloga.com/comments.xml',
  'http://alice.viabloga.com/wiki.rdf',
  'https://alice.viabloga.com/wiki.rdf',
  'http://alice.viabloga.com/cinema.xml',
  'http://alice.viabloga.com/cinema_full.xml',
]

const feedLeftAloneUrls = ['http://alice.viabloga.com/cinema.shtml', 'http://example.com/atom']

const pageCases: Array<PageCase> = [
  ['http://alice.viabloga.com/', 'blog', { host: 'alice.viabloga.com', scheme: 'http' }],
  [
    'http://alice.viabloga.com/news/canal-du-midi',
    'blog',
    { host: 'alice.viabloga.com', scheme: 'http' },
  ],
  [
    'http://alice.viabloga.com/cinema.shtml',
    'category',
    { host: 'alice.viabloga.com', category: 'cinema', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'http://www.alice.viabloga.com/',
  'http://www.viabloga.com/',
  'http://viabloga.com/',
  'http://example.com/',
  'not-a-url',
]

describe('viabloga', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = viabloga.feeds.readUrl(value)

      expect(viabloga.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a post page', () => {
      const value = 'http://alice.viabloga.com/news/canal-du-midi'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'http://alice.viabloga.com/cinema.shtml'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'http://alice.viabloga.com/'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a theme feed, which the table does not hold', () => {
      const value = 'https://alice.viabloga.com/rss/theme/example.xml'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a dotted name in place of a category', () => {
      const value = 'http://alice.viabloga.com/sitemap.old.xml'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category name with the RDF extension', () => {
      const value = 'http://alice.viabloga.com/cinema.rdf'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'http://viabloga.com/index.xml'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'http://www.viabloga.com/index.xml'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'http://blog.alice.viabloga.com/index.xml'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/index.xml'

      expect(viabloga.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the blog a post page is on', () => {
      const value = 'http://alice.viabloga.com/news/canal-du-midi'
      const params = {}
      const expected = 'http://alice.viabloga.com/index.xml'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a blog', () => {
      const value = 'http://alice.viabloga.com/'
      const params = {}
      const expected = 'http://alice.viabloga.com/atom.xml'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RDF posts feed of a blog', () => {
      const value = 'http://alice.viabloga.com/'
      const params = {}
      const expected = 'http://alice.viabloga.com/index.rdf'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the comments feed of a blog', () => {
      const value = 'http://alice.viabloga.com/'
      const params = {}
      const expected = 'http://alice.viabloga.com/comments.xml'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the wiki feed of a blog', () => {
      const value = 'http://alice.viabloga.com/'
      const params = {}
      const expected = 'http://alice.viabloga.com/wiki.rdf'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('wiki', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = 'http://alice.viabloga.com/cinema.shtml'
      const params = { category: 'cinema' }
      const expected = 'http://alice.viabloga.com/cinema.xml'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should encode a non-ASCII letter in a category', () => {
      const value = 'http://alice.viabloga.com/'
      const params = { category: 'cinéma' }
      const expected = 'http://alice.viabloga.com/cin%C3%A9ma.xml'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an https blog', () => {
      const value = 'https://alice.viabloga.com/'
      const params = {}
      const expected = 'https://alice.viabloga.com/index.xml'
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the category feed of a dotted name', () => {
      const value = 'http://alice.viabloga.com/'
      const params = { category: 'sitemap.old' }
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the category feed without a category', () => {
      const value = 'http://alice.viabloga.com/'
      const params = {}
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(viabloga.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the Atom posts feed with and without its extension', () => {
      const value = 'http://alice.viabloga.com/'
      const params = {}
      const expected: FeedSpellings = {
        uri: ['http://alice.viabloga.com/atom.xml', 'http://alice.viabloga.com/atom'],
        hint: { key: 'viabloga:posts', format: 'atom' },
      }
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the category feed without its full text feed, a row of its own', () => {
      const value = 'http://alice.viabloga.com/'
      const params = { category: 'cinema' }
      const expected: FeedEntry = {
        uri: 'http://alice.viabloga.com/cinema.xml',
        hint: { key: 'viabloga:category', format: 'rss' },
      }
      const pageFeeds = viabloga.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('category', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = viabloga.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [viabloga])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = viabloga.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [viabloga])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [viabloga])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = viabloga.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(viabloga.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.viabloga.com/news.SHTML'
      const page = viabloga.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
