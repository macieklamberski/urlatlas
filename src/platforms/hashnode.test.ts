import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { hashnode } from './hashnode.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.hashnode.dev/rss.xml', { key: 'hashnode:blog' }],
  ['http://example.hashnode.dev/rss.xml', { key: 'hashnode:blog' }],
  ['https://example.hashnode.com/rss.xml', { key: 'hashnode:blog' }],
]

const feedMainUrls = [
  'https://example.hashnode.dev/rss.xml',
  'http://example.hashnode.dev/rss.xml',
  'https://example.hashnode.com/rss.xml',
]

const feedLeftAloneUrls = [
  'https://example.hashnode.dev/rss.xml/',
  'https://example.hashnode.dev/some-article-slug',
  'https://example.com/rss.xml',
]

const pageCases: Array<PageCase> = [
  ['https://jane.hashnode.dev/', 'blog', { host: 'jane.hashnode.dev', scheme: 'https' }],
  ['https://example.hashnode.dev', 'blog', { host: 'example.hashnode.dev', scheme: 'https' }],
  ['https://example.hashnode.com', 'blog', { host: 'example.hashnode.com', scheme: 'https' }],
  ['https://api.hashnode.dev', 'blog', { host: 'api.hashnode.dev', scheme: 'https' }],
  [
    'https://example.hashnode.dev/some-article-slug',
    'blog',
    { host: 'example.hashnode.dev', scheme: 'https' },
  ],
  [
    'http://example.hashnode.dev/some-article-slug',
    'blog',
    { host: 'example.hashnode.dev', scheme: 'http' },
  ],
  [
    'https://example.hashnode.com/rss.xml',
    'blog',
    { host: 'example.hashnode.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://blog.example.hashnode.dev',
  'https://hashnode.dev',
  'https://www.hashnode.dev',
  'https://hashnode.com',
  'https://www.hashnode.com',
  'https://example.com',
  'not-a-url',
]

describe('hashnode', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = hashnode.feeds.readUrl(value)

      expect(hashnode.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://example.hashnode.dev/some-article-slug'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a path', () => {
      const value = 'https://example.hashnode.dev/blog/rss.xml'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file of a blog', () => {
      const value = 'https://example.hashnode.dev/atom.xml'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.hashnode.dev/rss.xml'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a path on the apex', () => {
      const value = 'https://hashnode.com/blog/rss.xml'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://hashnode.com/rss.xml'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.hashnode.com/rss.xml'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss.xml'

      expect(hashnode.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the blog a page is on', () => {
      const value = 'https://example.hashnode.dev/some-article-slug'
      const expected = 'https://example.hashnode.dev/rss.xml'
      const pageFeeds = hashnode.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should build the feed of a blog on hashnode.com', () => {
      const value = 'https://example.hashnode.com/'
      const expected = 'https://example.hashnode.com/rss.xml'
      const pageFeeds = hashnode.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://example.hashnode.dev/'
      const expected = 'http://example.hashnode.dev/rss.xml'
      const pageFeeds = hashnode.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should return undefined for the blog feed without a page', () => {
      expect(hashnode.feeds.getFeedUrl('blog')).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = hashnode.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hashnode])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [hashnode])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = hashnode.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hashnode.pages.readUrl(value)).toBeUndefined()
    })
  })
})
