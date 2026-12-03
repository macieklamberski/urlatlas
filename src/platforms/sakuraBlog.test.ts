import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { sakuraBlog } from './sakuraBlog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.sblo.jp/index20.rdf', { key: 'sakura-blog:posts', format: 'rss' }],
  ['http://alice.sblo.jp/index.rdf', { key: 'sakura-blog:posts', format: 'rdf' }],
  ['https://alice.sblo.jp/rss.xml', { key: 'sakura-blog:posts', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://www.alice.sblo.jp/index20.rdf', { key: 'sakura-blog:posts', format: 'rss' }],
  ['http://www.alice.sblo.jp/index.rdf', { key: 'sakura-blog:posts', format: 'rdf' }],
]

const feedMainUrls = [
  'http://alice.sblo.jp/index20.rdf',
  'http://alice.sblo.jp/index.rdf',
  'https://alice.sblo.jp/rss.xml',
]

const feedLeftAloneUrls = [
  'http://alice.sblo.jp/article/123456.html',
  'http://example.com/index20.rdf',
]

const pageCases: Array<PageCase> = [
  ['http://alice.sblo.jp/', 'blog', { host: 'alice.sblo.jp', scheme: 'http' }],
  ['http://alice.sblo.jp/article/123456.html', 'blog', { host: 'alice.sblo.jp', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  ['http://www.alice.sblo.jp/', 'blog', { host: 'alice.sblo.jp', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'http://sblo.jp/',
  'http://www.sblo.jp/',
  'http://blog.alice.sblo.jp/',
  'https://alice.seesaa.net/',
  'https://example.com/',
  'not-a-url',
]

describe('sakuraBlog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = sakuraBlog.feeds.readUrl(value)

      expect(sakuraBlog.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an article page', () => {
      const value = 'http://alice.sblo.jp/article/123456.html'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'http://alice.sblo.jp/'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file on a blog', () => {
      const value = 'http://alice.sblo.jp/atom.xml'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'http://blog.alice.sblo.jp/index20.rdf'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'http://sblo.jp/index20.rdf'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'http://www.sblo.jp/index.rdf'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss.xml path on the www host', () => {
      const value = 'http://www.sblo.jp/rss.xml'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a Seesaa blog', () => {
      const value = 'https://alice.seesaa.net/index20.rdf'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the RSS 2.0 feed path on another host', () => {
      const value = 'http://example.com/index20.rdf'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss.xml path on another host', () => {
      const value = 'https://example.com/rss.xml'

      expect(sakuraBlog.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(sakuraBlog.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 2.0 feed over http for a page opened over https', () => {
      const value = 'https://alice.sblo.jp/article/123456.html'
      const params = {}
      const expected = 'http://alice.sblo.jp/index20.rdf'
      const pageFeeds = sakuraBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the RDF feed over http for a page opened over https', () => {
      const value = 'https://alice.sblo.jp/article/123456.html'
      const params = {}
      const expected = 'http://alice.sblo.jp/index.rdf'
      const pageFeeds = sakuraBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(sakuraBlog.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS 2.0 feed over http', () => {
      const value = 'https://alice.sblo.jp/article/123456.html'
      const params = {}
      const expected: FeedEntry = {
        uri: 'http://alice.sblo.jp/index20.rdf',
        hint: { key: 'sakura-blog:posts', format: 'rss' },
      }
      const pageFeeds = sakuraBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return rss.xml over https under the redesign variant', () => {
      const value = 'https://alice.sblo.jp/article/123456.html'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alice.sblo.jp/rss.xml',
        hint: { key: 'sakura-blog:posts', format: 'rss' },
      }
      const pageFeeds = sakuraBlog.feeds.forSite(value)
      const spellings = pageFeeds?.getFeedSpellings('posts', {
        values: params,
        format: 'rss',
        variant: 'redesign',
      })

      expect(spellings).toEqual(expected)
    })

    it('should build rss.xml over https for a page opened over http', () => {
      const value = 'http://alice.sblo.jp/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://alice.sblo.jp/rss.xml',
        hint: { key: 'sakura-blog:posts', format: 'rss' },
      }
      const pageFeeds = sakuraBlog.feeds.forSite(value)
      const spellings = pageFeeds?.getFeedSpellings('posts', {
        values: params,
        format: 'rss',
        variant: 'redesign',
      })

      expect(spellings).toEqual(expected)
    })

    it('should return the RDF feed alone', () => {
      const value = 'https://alice.sblo.jp/article/123456.html'
      const params = { scheme: 'http' }
      const expected: FeedEntry = {
        uri: 'http://alice.sblo.jp/index.rdf',
        hint: { key: 'sakura-blog:posts', format: 'rdf' },
      }
      const pageFeeds = sakuraBlog.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'rdf' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(sakuraBlog.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = sakuraBlog.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sakuraBlog])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sakuraBlog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = sakuraBlog.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(sakuraBlog.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = sakuraBlog.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
