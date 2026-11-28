import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { blogalia } from './blogalia.js'
import type { FeedClaimCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.blogalia.com/rdf.xml', { key: 'blogalia:posts', format: 'rdf' }],
  ['https://example.blogalia.com/rss20.xml', { key: 'blogalia:posts', format: 'rss' }],
  ['http://example.blogalia.com/rdf.xml', { key: 'blogalia:posts', format: 'rdf' }],
  ['http://example.blogalia.com/rss20.xml', { key: 'blogalia:posts', format: 'rss' }],
  ['https://www.blogalia.com/rdf.xml', { key: 'blogalia:posts', format: 'rdf' }],
  ['https://www.blogalia.com/rss20.xml', { key: 'blogalia:posts', format: 'rss' }],
]

const pageCases: Array<PageCase> = [
  ['https://example.blogalia.com/', 'blog', { host: 'example.blogalia.com', scheme: 'https' }],
  [
    'https://example.blogalia.com/historias/12345',
    'blog',
    { host: 'example.blogalia.com', scheme: 'https' },
  ],
  ['https://www.blogalia.com/', 'blog', { host: 'www.blogalia.com', scheme: 'https' }],
  ['http://example.blogalia.com/', 'blog', { host: 'example.blogalia.com', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example.blogalia.com/',
  'https://blogalia.com/',
  'https://example.blogia.com/',
  'https://example.com/',
  'not-a-url',
]

describe('blogalia', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(blogalia.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a story page', () => {
      const value = 'https://example.blogalia.com/historias/12345'

      expect(blogalia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://example.blogalia.com/'

      expect(blogalia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file no row names', () => {
      const value = 'https://example.blogalia.com/atom.xml'

      expect(blogalia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://blogalia.com/rdf.xml'

      expect(blogalia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://example.beta.blogalia.com/rdf.xml'

      expect(blogalia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www in front of a blog', () => {
      const value = 'https://www.example.blogalia.com/rdf.xml'

      expect(blogalia.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rdf.xml'

      expect(blogalia.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(blogalia.feeds.getFeedUrl('posts', value, 'rdf')).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the rdf feed of the blog a story page is on', () => {
      const value = 'https://example.blogalia.com/historias/12345'
      const expected = 'https://example.blogalia.com/rdf.xml'
      const feedUrl = blogalia.feeds.forSite(value)?.getFeedUrl('posts', {}, 'rdf')

      expect(feedUrl).toBe(expected)
    })

    it('should build the rss feed of the blog a story page is on', () => {
      const value = 'https://example.blogalia.com/historias/12345'
      const expected = 'https://example.blogalia.com/rss20.xml'
      const feedUrl = blogalia.feeds.forSite(value)?.getFeedUrl('posts', {}, 'rss')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.blogalia.com/'
      const expected = 'http://example.blogalia.com/rdf.xml'
      const feedUrl = blogalia.feeds.forSite(value)?.getFeedUrl('posts', {}, 'rdf')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of the blog on www', () => {
      const value = 'https://www.blogalia.com/'
      const expected = 'https://www.blogalia.com/rdf.xml'
      const feedUrl = blogalia.feeds.forSite(value)?.getFeedUrl('posts', {}, 'rdf')

      expect(feedUrl).toBe(expected)
    })

    it('should return the rdf feed with its format in the hint', () => {
      const value = 'https://example.blogalia.com/'
      const expected: FeedEntry = {
        uri: 'https://example.blogalia.com/rdf.xml',
        hint: { key: 'blogalia:posts', format: 'rdf' },
      }
      const feed = blogalia.feeds.forSite(value)?.getFeedEntry('posts', {}, 'rdf')

      expect(feed).toEqual(expected)
    })

    it('should return the rss feed with its format in the hint', () => {
      const value = 'https://example.blogalia.com/'
      const expected: FeedEntry = {
        uri: 'https://example.blogalia.com/rss20.xml',
        hint: { key: 'blogalia:posts', format: 'rss' },
      }
      const feed = blogalia.feeds.forSite(value)?.getFeedEntry('posts', {}, 'rss')

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed over https', () => {
      const value = 'https://example.blogalia.com/rdf.xml'

      expect(getMainFeedUrl(value, [blogalia])).toBeUndefined()
    })

    it('should return undefined for a feed over http', () => {
      const value = 'http://example.blogalia.com/rss20.xml'

      expect(getMainFeedUrl(value, [blogalia])).toBeUndefined()
    })

    it('should return undefined for a story page', () => {
      const value = 'https://example.blogalia.com/historias/12345'

      expect(getMainFeedUrl(value, [blogalia])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = blogalia.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(blogalia.pages.readUrl(value)).toBeUndefined()
    })
  })
})
