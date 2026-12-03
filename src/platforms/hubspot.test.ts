import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { hubspot } from './hubspot.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://12345.hs-sites.com/rss.xml', { key: 'hubspot:blog' }],
  ['http://12345.hs-sites.com/rss.xml', { key: 'hubspot:blog' }],
  ['https://alice-12345.hs-sites-eu1.com/rss.xml', { key: 'hubspot:blog' }],
  ['https://alice-12345.hs-sites-ap1.com/rss.xml', { key: 'hubspot:blog' }],
  ['https://12345.hs-sites.com/author/alice/rss.xml', { key: 'hubspot:author' }],
  ['https://12345.hs-sites.com/tag/news/rss.xml', { key: 'hubspot:tag' }],
  ['https://12345.hs-sites.com/tag/news/rss.xml?utm_source=newsletter', { key: 'hubspot:tag' }],
  ['https://12345.hs-sites.com/topic/news/rss.xml', { key: 'hubspot:tag' }],
  ['https://12345.hs-sitesqa.com/topic/news/rss.xml', { key: 'hubspot:tag' }],
  ['https://12345.hs-sites.com/podcasts/67890/rss.xml', { key: 'hubspot:podcast' }],
  ['https://12345.hs-sites-na2.com/podcasts/67890/rss.xml', { key: 'hubspot:podcast' }],
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/blog/author/alice',
    'author',
    { scheme: 'https', host: 'example.com', base: ['blog'], name: 'alice' },
  ],
  [
    'https://example.com/author/alice',
    'author',
    { scheme: 'https', host: 'example.com', name: 'alice' },
  ],
  [
    'https://example.com/blog/tag/product-news/page/2',
    'tag',
    { scheme: 'https', host: 'example.com', base: ['blog'], name: 'product-news' },
  ],
  [
    'https://example.com/blog/topic/product-news',
    'tag',
    { scheme: 'https', host: 'example.com', base: ['blog'], topic: 'product-news' },
  ],
  [
    'https://example.com/blog/launch-day',
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'blog' },
  ],
  ['https://example.com/', 'blog', { scheme: 'https', host: 'example.com' }],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/news/blog/launch-day',
    'blog',
    { scheme: 'https', host: 'example.com', base: ['news', 'blog'] },
  ],
  [
    'https://example.com/news/blog/',
    'blog',
    { scheme: 'https', host: 'example.com', base: ['news', 'blog'] },
  ],
  [
    'https://example.com/news/blog/author/alice',
    'author',
    { scheme: 'https', host: 'example.com', base: ['news', 'blog'], name: 'alice' },
  ],
]

const refusedRootPageValues: Array<string> = ['https://example.com/about/author/alice', 'not-a-url']

describe('hubspot', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = hubspot.feeds.readUrl(value)

      expect(hubspot.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed on a host that only looks regional', () => {
      const value = 'https://alice-12345.hs-sites-eu.com/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed under a path', () => {
      const value = 'https://12345.hs-sites.com/blog/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed under a path', () => {
      const value = 'https://12345.hs-sites.com/blog/tag/news/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog post', () => {
      const value = 'https://12345.hs-sites.com/a-post'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://12345.hs-sites.com/tag/news'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://hs-sites.com/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.hs-sites.com/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested host', () => {
      const value = 'https://blog.12345.hs-sites.com/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast feed on a custom domain', () => {
      const value = 'https://example.com/podcasts/67890/rss.xml'

      expect(hubspot.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed at the host root', () => {
      const value = {
        scheme: 'https',
        host: '12345.hs-sites.com',
      }
      const expected = 'https://12345.hs-sites.com/rss.xml'

      expect(hubspot.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the blog feed under a blog root on a custom domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/rss.xml'

      expect(hubspot.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed without a host', () => {
      const value = {}

      expect(hubspot.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })

    it('should build the feed of an author', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        name: 'alice',
      }
      const expected = 'https://example.com/blog/author/alice/rss.xml'

      expect(hubspot.feeds.getFeedUrl('author', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        name: 'news',
      }
      const expected = 'https://example.com/blog/tag/news/rss.xml'

      expect(hubspot.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should encode a tag name that would change the path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        name: 'film noir/1940s',
      }
      const expected = 'https://example.com/blog/tag/film%20noir%2F1940s/rss.xml'

      expect(hubspot.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        topic: 'news',
      }
      const expected = 'https://example.com/blog/topic/news/rss.xml'

      expect(hubspot.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of a podcast', () => {
      const value = {
        scheme: 'https',
        host: '12345.hs-sites.com',
        id: '67890',
      }
      const expected = 'https://12345.hs-sites.com/podcasts/67890/rss.xml'

      expect(hubspot.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the author feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        name: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/blog/author/alice/rss.xml',
        hint: { key: 'hubspot:author' },
      }

      expect(hubspot.feeds.getFeedEntry('author', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the blog feed at the origin of a page on a custom domain', () => {
      const value = 'https://example.com/blog/a-post'
      const expected = 'https://example.com/rss.xml'
      const feedUrl = hubspot.feeds.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://12345.hs-sites.com/a-post'
      const expected = 'http://12345.hs-sites.com/rss.xml'
      const feedUrl = hubspot.feeds.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should build the tag feed under the blog root given', () => {
      const value = 'https://www.example.com/blog/tag/news'
      const params = {
        scheme: 'https',
        host: 'www.example.com',
        base: ['blog'],
        name: 'news',
      }
      const expected = 'https://www.example.com/blog/tag/news/rss.xml'
      const feedUrl = hubspot.feeds.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a blog feed over http', () => {
      const value = 'http://12345.hs-sites.com/rss.xml'

      expect(getMainFeedUrl(value, [hubspot])).toBe(value)
    })

    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://12345.hs-sites.com/rss.xml'

      expect(getMainFeedUrl(value, [hubspot])).toBe(value)
    })

    it('should keep a topic feed, which is no alias of the tag feed', () => {
      const value = 'https://12345.hs-sites.com/topic/news/rss.xml'

      expect(getMainFeedUrl(value, [hubspot])).toBe(value)
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'http://example.com/rss.xml'

      expect(getMainFeedUrl(value, [hubspot])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/blog/Topic/news'
      const options = { isAnyHost: true }
      const expected = 'tag'
      const page = hubspot.pages.readUrl(value, options)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = hubspot.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(rootPageCases)(
      'should read %s under its blog root as the %s page',
      (value, key, params) => {
        const options = {
          isAnyHost: true,
          base: '/news/blog',
        }
        const page: UrlMatch<string, UrlRow> | undefined = hubspot.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      },
    )

    it.each(refusedRootPageValues)(
      'should return undefined under the blog root for %s',
      (value) => {
        const options = {
          isAnyHost: true,
          base: '/news/blog',
        }

        expect(hubspot.pages.readUrl(value, options)).toBeUndefined()
      },
    )
  })
})
