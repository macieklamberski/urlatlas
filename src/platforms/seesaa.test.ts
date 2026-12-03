import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { seesaa } from './seesaa.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.seesaa.net/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['http://alice.seesaa.net/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['https://alice.seesaa.net/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['http://alice.seesaa.net/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['https://alice.seesaa.net/index_custom.rdf', { key: 'seesaa:podcast', format: 'rss' }],
  ['https://alice.seesaa.space/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['https://alice.seesaa.space/index_custom.rdf', { key: 'seesaa:podcast', format: 'rss' }],
  ['https://alice.seesaa.co.jp/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['https://alice.iiblog.jp/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['https://alice.sokuho.org/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['http://alice.stablo.jp/index20.rdf', { key: 'seesaa:posts', format: 'rss' }],
  ['http://alice.stablo.jp/index.rdf', { key: 'seesaa:posts', format: 'rdf' }],
  ['https://alice.xblog.jp/index_custom.rdf', { key: 'seesaa:podcast', format: 'rss' }],
]

const stabloMainFeedUrls: Array<string> = [
  'http://alice.stablo.jp/index20.rdf',
  'http://alice.stablo.jp/index.rdf',
  'http://alice.stablo.jp/index_custom.rdf',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.seesaa.net/',
    'blog',
    { blog: 'example', domain: 'seesaa.net', scheme: 'https' },
  ],
  [
    'https://example.seesaa.net/article/1.html',
    'blog',
    { blog: 'example', domain: 'seesaa.net', scheme: 'https' },
  ],
  [
    'https://example.seesaa.space/',
    'blog',
    { blog: 'example', domain: 'seesaa.space', scheme: 'https' },
  ],
  ['http://example.stablo.jp/', 'blog', { blog: 'example', domain: 'stablo.jp', scheme: 'http' }],
  ['https://example.xblog.jp/', 'blog', { blog: 'example', domain: 'xblog.jp', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://seesaa.net/',
  'https://seesaa.space/',
  'https://www.seesaa.net/',
  'https://example.up.seesaa.net/image/photo.jpg',
  'https://blog.example.seesaa.net/',
  'https://example.exblog.jp/',
  'https://example.com/',
  'not-a-url',
]

describe('seesaa', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = seesaa.feeds.readUrl(value)

      expect(seesaa.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an article page', () => {
      const value = 'https://alice.seesaa.net/article/123.html'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name the table does not hold', () => {
      const value = 'https://alice.seesaa.net/index.xml'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed name below a path', () => {
      const value = 'https://alice.seesaa.net/category/index20.rdf'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a blog image host', () => {
      const value = 'https://alice.up.seesaa.net/index.rdf'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://seesaa.net/index.rdf'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.seesaa.net/index.rdf'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a listed domain under another top-level domain', () => {
      const value = 'https://alice.iiblog.com/index20.rdf'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/index.rdf'

      expect(seesaa.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected = 'https://alice.seesaa.net/index20.rdf'

      expect(seesaa.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RDF posts feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected = 'https://alice.seesaa.net/index.rdf'

      expect(seesaa.feeds.getFeedUrl('posts', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the posts feed of a stablo.jp blog over http', () => {
      const value = {
        scheme: 'http',
        host: 'alice.stablo.jp',
      }
      const expected = 'http://alice.stablo.jp/index20.rdf'

      expect(seesaa.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the podcast feed of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected = 'https://alice.seesaa.net/index_custom.rdf'

      expect(seesaa.feeds.getFeedUrl('podcast', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a host', () => {
      const value = {}

      expect(seesaa.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RDF posts feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'alice.seesaa.net',
      }
      const expected: FeedEntry = {
        uri: 'https://alice.seesaa.net/index.rdf',
        hint: {
          key: 'seesaa:posts',
          format: 'rdf',
        },
      }

      expect(seesaa.feeds.getFeedEntry('posts', { values: value, format: 'rdf' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the posts feed on the host of an article page', () => {
      const value = 'https://alice.seesaa.net/article/123.html'
      const expected = 'https://alice.seesaa.net/index20.rdf'
      const pageFeeds = seesaa.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the posts feed over http for an https stablo.jp page', () => {
      const value = 'https://alice.stablo.jp/'
      const expected = 'http://alice.stablo.jp/index20.rdf'
      const pageFeeds = seesaa.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the podcast feed under a scheme passed for an http page', () => {
      const value = 'http://alice.xblog.jp/'
      const params = { scheme: 'https' }
      const expected = 'https://alice.xblog.jp/index_custom.rdf'
      const pageFeeds = seesaa.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the posts feed over http for a stablo.jp page whatever scheme is passed', () => {
      const value = 'https://alice.stablo.jp/'
      const params = { scheme: 'https' }
      const expected = 'http://alice.stablo.jp/index20.rdf'
      const pageFeeds = seesaa.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://alice.seesaa.net/index20.rdf'

      expect(getMainFeedUrl(value, [seesaa])).toBe(value)
    })

    it.each(stabloMainFeedUrls)('should keep %s, a stablo.jp feed over http', (value) => {
      const exactRead = seesaa.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [seesaa])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep an RDF posts feed, which is no alias of the RSS feed', () => {
      const value = 'https://alice.seesaa.net/index.rdf'

      expect(getMainFeedUrl(value, [seesaa])).toBe(value)
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/index20.rdf'

      expect(getMainFeedUrl(value, [seesaa])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = seesaa.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(seesaa.pages.readUrl(value)).toBeUndefined()
    })
  })
})
