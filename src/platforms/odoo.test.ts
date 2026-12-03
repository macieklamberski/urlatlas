import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { odoo } from './odoo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://acme.odoo.com/blog/news-1/feed', { key: 'odoo:blog', format: 'atom' }],
  ['https://acme.odoo.com/fr/blog/news-1/feed', { key: 'odoo:blog', format: 'atom' }],
  ['https://acme.odoo.com/fr_FR/blog/actualites-5/feed', { key: 'odoo:blog', format: 'atom' }],
  ['http://acme.odoo.com/en_GB/blog/news-2/feed', { key: 'odoo:blog', format: 'atom' }],
  ['https://acme.odoo.com/es_419/blog/news-1/feed', { key: 'odoo:blog', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://acme.odoo.com/blog/1/feed/', { key: 'odoo:blog', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://acme.odoo.com/blog/1/feed/', 'http://acme.odoo.com/blog/1/feed'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/news-1',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/news-1/ubuntu-touch-q-a-199-4013',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/news-1/post/a-post-12',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/fr_FR/blog/actualites-5',
    'blog',
    { language: 'fr_FR', blog: 'actualites-5', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/fr/blog/actualites-5',
    'blog',
    { language: 'fr', blog: 'actualites-5', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/es_419/blog/noticias-5',
    'blog',
    { language: 'es_419', blog: 'noticias-5', scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.odoo.com/Blog/news-1',
    'blog',
    { blog: 'news-1', scheme: 'https', host: 'example.odoo.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/abcd/blog/news-1',
  'https://example.com/blog',
  'https://example.com/blog/tag/audiocast-1',
  'https://example.com/blog/news',
  'https://example.com/a/b/blog/news-1',
  'not-a-url',
]

describe('odoo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = odoo.feeds.readUrl(value)

      expect(odoo.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed under a prefix that names no language', () => {
      const value = 'https://acme.odoo.com/xx/blog/news-1/feed'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under a word in place of the language', () => {
      const value = 'https://acme.odoo.com/shop/blog/news-1/feed'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page on a database subdomain', () => {
      const value = 'https://acme.odoo.com/blog/news-1'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a blog', () => {
      const value = 'https://acme.odoo.com/blog/feed'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blog/news-1/feed'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://odoo.com/blog/news-1/feed'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.odoo.com/blog/odoo-news-5/feed'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://shop.acme.odoo.com/blog/news-1/feed'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(odoo.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(odoo.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed on a database subdomain', () => {
      const value = { blog: 'news-1' }
      const expected = 'https://acme.odoo.com/blog/news-1/feed'
      const pageFeeds = odoo.feeds.forSite('https://acme.odoo.com/blog/news-1/a-post-12')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme and drop the language prefix of the page', () => {
      const value = { blog: 'news-1' }
      const expected = 'http://acme.odoo.com/blog/news-1/feed'
      const pageFeeds = odoo.feeds.forSite('http://acme.odoo.com/fr/blog/news-1')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the blog feed on a custom domain', () => {
      const value = { blog: 'news-1' }
      const expected = 'https://www.example.com/blog/news-1/feed'
      const pageFeeds = odoo.feeds.forSite('https://www.example.com/blog/news-1')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a space in a blog', () => {
      const value = { blog: 'our news-1' }
      const expected = 'https://acme.odoo.com/blog/our%20news-1/feed'
      const pageFeeds = odoo.feeds.forSite('https://acme.odoo.com/')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the blog feed without a blog', () => {
      const value = {}
      const pageFeeds = odoo.feeds.forSite('https://acme.odoo.com/')

      expect(pageFeeds?.getFeedUrl('blog', { values: value, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for a feed without the page of a site', () => {
      const value = { blog: 'news-1' }

      expect(odoo.feeds.getFeedUrl('blog', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed of a site with its hint', () => {
      const value = { blog: 'news-1' }
      const expected: FeedEntry = {
        uri: 'https://acme.odoo.com/blog/news-1/feed',
        hint: { key: 'odoo:blog', format: 'atom' },
      }
      const pageFeeds = odoo.feeds.forSite('https://acme.odoo.com/blog/news-1')

      expect(pageFeeds?.getFeedEntry('blog', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = odoo.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [odoo])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://acme.odoo.com/blog/news-1/feed'

      expect(getMainFeedUrl(value, [odoo])).toBe(value)
    })

    it('should keep a blog feed over http, which is no alias of https', () => {
      const value = 'http://acme.odoo.com/blog/news-1/feed'

      expect(getMainFeedUrl(value, [odoo])).toBe(value)
    })

    it('should keep a feed under a language, which is no alias of the bare feed', () => {
      const value = 'https://acme.odoo.com/fr_FR/blog/news-1/feed'

      expect(getMainFeedUrl(value, [odoo])).toBe(value)
    })

    it('should return undefined for a feed under a prefix that names no language', () => {
      const value = 'https://acme.odoo.com/xx/blog/news-1/feed'

      expect(getMainFeedUrl(value, [odoo])).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/blog/news-1/feed'

      expect(getMainFeedUrl(value, [odoo])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [odoo])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = odoo.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(odoo.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Blog/news-1'
      const options = { isAnyHost: true }
      const page = odoo.pages.readUrl(value, options)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = odoo.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
