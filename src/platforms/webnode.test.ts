import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { webnode } from './webnode.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.webnode.page/rss/all.xml', { key: 'webnode:articles' }],
  ['http://example.webnode.page/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.com.br/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.cat/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.de/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.co.uk/rss/all.xml', { key: 'webnode:articles' }],
  ['https://example.webnode.page/rss/blog.xml', { key: 'webnode:section' }],
  ['http://example.webnode.cz/rss/aktuality.xml', { key: 'webnode:section' }],
  ['https://example.webnode.sk/rss/aktualne.xml', { key: 'webnode:section' }],
]

const feedMainUrlCases = ['https://example.com/rss/all.xml']

const pageCases: Array<PageCase> = [
  [
    'https://d11bh4d8fhuq47.cloudfront.net/_system/client/js/compressed/frontend.package.js',
    'client',
    {},
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://dave.webnode.es/quienes-somos-/',
    'section',
    { section: 'quienes-somos-', scheme: 'https', host: 'dave.webnode.es' },
  ],
  [
    'https://grace-concierge.webnode.vn/our-team/associate/',
    'section',
    {
      parent: ['our-team'],
      section: 'associate',
      scheme: 'https',
      host: 'grace-concierge.webnode.vn',
    },
  ],
  [
    'https://bob.webnode.page/%e0%ae%95%e0%ae%9f/',
    'site',
    { scheme: 'https', host: 'bob.webnode.page' },
  ],
  ['https://erin.webnode.cz/sitemap/', 'site', { scheme: 'https', host: 'erin.webnode.cz' }],
  [
    'https://erin.webnode.cz/about/sitemap/',
    'section',
    { parent: ['about'], section: 'sitemap', scheme: 'https', host: 'erin.webnode.cz' },
  ],
  ['https://prisovice.knihovna.cz/', 'site', { scheme: 'https', host: 'prisovice.knihovna.cz' }],
  ['https://frank.webnode.sk/news/hasic/', 'site', { scheme: 'https', host: 'frank.webnode.sk' }],
  ['https://www.edumax.cz/products/petra/', 'site', { scheme: 'https', host: 'www.edumax.cz' }],
  [
    'https://alice-smith.webnode.cz/archive/news/',
    'site',
    { scheme: 'https', host: 'alice-smith.webnode.cz' },
  ],
  [
    'https://alice-smith.webnode.cz/about',
    'site',
    { scheme: 'https', host: 'alice-smith.webnode.cz' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  ['https://frank.webnode.sk/News/hasic/', 'site', { scheme: 'https', host: 'frank.webnode.sk' }],
]

const feedMainUrls = [
  'https://example.webnode.page/rss/all.xml',
  'http://example.webnode.page/rss/all.xml',
  'https://example.webnode.sk/rss/aktualne.xml',
]

describe('webnode', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = webnode.feeds.readUrl(value)

      expect(webnode.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a page on a site subdomain', () => {
      const value = 'https://example.webnode.page/blog/'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section feed path without its extension', () => {
      const value = 'https://example.webnode.page/rss/blog'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path nested below the feed folder', () => {
      const value = 'https://example.webnode.page/rss/news/blog.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://webnode.cz/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.webnode.page/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://cms.example.webnode.page/rss/all.xml'

      expect(webnode.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the site feed without a page', () => {
      const value = {}

      expect(webnode.feeds.getFeedUrl('articles', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the site feed of a page', () => {
      const value = 'https://example.webnode.page/blog/'
      const expected = 'https://example.webnode.page/rss/all.xml'
      const feedUrl = webnode.feeds.forSite(value)?.getFeedUrl('articles')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = 'https://example.webnode.page/blog/'
      const params = { section: 'blog' }
      const expected = 'https://example.webnode.page/rss/blog.xml'
      const feedUrl = webnode.feeds.forSite(value)?.getFeedUrl('section', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should encode a space in a section', () => {
      const value = 'https://example.webnode.page/'
      const params = { section: 'my news' }
      const expected = 'https://example.webnode.page/rss/my%20news.xml'
      const feedUrl = webnode.feeds.forSite(value)?.getFeedUrl('section', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the section feed without a section', () => {
      const value = 'https://example.webnode.page/blog/'
      const feedUrl = webnode.feeds.forSite(value)?.getFeedUrl('section')

      expect(feedUrl).toBeUndefined()
    })

    it('should keep the http scheme of a page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/rss/all.xml'
      const feedUrl = webnode.feeds.forSite(value)?.getFeedUrl('articles')

      expect(feedUrl).toBe(expected)
    })

    it('should return the site feed of a site on its own domain with its hint', () => {
      const value = 'https://example.com/'
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/all.xml',
        hint: { key: 'webnode:articles' },
      }
      const articles = webnode.feeds.forSite(value)?.getFeedEntry('articles')

      expect(articles).toEqual(expected)
    })

    it('should return the section feed of a site on its own domain with its hint', () => {
      const value = 'https://example.com/blog/'
      const params = { section: 'blog' }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/blog.xml',
        hint: { key: 'webnode:section' },
      }
      const section = webnode.feeds.forSite(value)?.getFeedEntry('section', { values: params })

      expect(section).toEqual(expected)
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(webnode.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = webnode.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [webnode])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrlCases)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [webnode])).toBeUndefined()
    })

    it('should drop www in front of a site under http', () => {
      const value = 'http://www.example.webnode.page/rss/all.xml'
      const expected = 'http://example.webnode.page/rss/all.xml'

      expect(getMainFeedUrl(value, [webnode])).toBe(expected)
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://erin.webnode.cz/Sitemap/'
      const page = webnode.pages.readUrl(value)

      expect(page?.key).toBe('site')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = webnode.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = webnode.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    describe('edge spellings', () => {
      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = webnode.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
