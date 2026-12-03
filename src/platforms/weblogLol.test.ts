import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { weblogLol } from './weblogLol.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.weblog.lol/rss.xml', { key: 'weblog-lol:posts', format: 'rss' }],
  ['https://alice.weblog.lol/atom.xml', { key: 'weblog-lol:posts', format: 'atom' }],
  ['https://alice.weblog.lol/feed.json', { key: 'weblog-lol:posts', format: 'json' }],
]

const feedMainUrls = [
  'https://alice.weblog.lol/rss.xml',
  'https://alice.weblog.lol/atom.xml',
  'https://alice.weblog.lol/feed.json',
]

const feedLeftAloneUrls = [
  'https://alice.weblog.lol/rss.xml/',
  'https://alice.weblog.lol/some-article-slug',
  'https://example.com/rss.xml',
]

const pageCases: Array<PageCase> = [
  ['https://example.weblog.lol/', 'blog', { host: 'example.weblog.lol', scheme: 'https' }],
  ['https://alice.weblog.lol', 'blog', { host: 'alice.weblog.lol', scheme: 'https' }],
  [
    'https://alice.weblog.lol/some-article-slug',
    'blog',
    { host: 'alice.weblog.lol', scheme: 'https' },
  ],
  ['http://alice.weblog.lol/', 'blog', { host: 'alice.weblog.lol', scheme: 'http' }],
  ['https://alice.weblog.lol/rss.xml', 'blog', { host: 'alice.weblog.lol', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.weblog.lol',
  'https://weblog.lol',
  'https://www.weblog.lol',
  'https://example.com',
  'not-a-url',
]

describe('weblogLol', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = weblogLol.feeds.readUrl(value)

      expect(weblogLol.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.weblog.lol/some-article-slug'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.weblog.lol/'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file name no row lists', () => {
      const value = 'https://alice.weblog.lol/feed.xml'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a tag page', () => {
      const value = 'https://alice.weblog.lol/tag/example/rss.xml'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.weblog.lol/rss.xml'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.weblog.lol/rss.xml'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://weblog.lol/rss.xml'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss.xml'

      expect(weblogLol.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of the blog a page is on', () => {
      const value = 'https://alice.weblog.lol/some-article-slug'
      const expected = 'https://alice.weblog.lol/rss.xml'
      const pageFeeds = weblogLol.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of the blog a page is on', () => {
      const value = 'https://alice.weblog.lol/some-article-slug'
      const expected = 'https://alice.weblog.lol/atom.xml'
      const pageFeeds = weblogLol.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBe(expected)
    })

    it('should build the JSON feed of the blog a page is on', () => {
      const value = 'https://alice.weblog.lol/some-article-slug'
      const expected = 'https://alice.weblog.lol/feed.json'
      const pageFeeds = weblogLol.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'json' })).toBe(expected)
    })

    it('should build the https feed for an http page', () => {
      const value = 'http://alice.weblog.lol/'
      const expected = 'https://alice.weblog.lol/rss.xml'
      const pageFeeds = weblogLol.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(weblogLol.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write an http feed over https', () => {
      const value = 'http://alice.weblog.lol/rss.xml'
      const expected = 'https://alice.weblog.lol/rss.xml'

      expect(getMainFeedUrl(value, [weblogLol])).toBe(expected)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = weblogLol.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [weblogLol])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [weblogLol])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = weblogLol.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(weblogLol.pages.readUrl(value)).toBeUndefined()
    })
  })
})
