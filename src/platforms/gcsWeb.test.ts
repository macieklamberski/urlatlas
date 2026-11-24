import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { gcsWeb } from './gcsWeb.js'

type GcsWebKey = Parameters<typeof gcsWeb.feeds.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.gcs-web.com/rss/news-releases.xml', { key: 'gcs-web:news-releases' }],
  ['https://example.gcs-web.com/rss/sec-filings.xml', { key: 'gcs-web:sec-filings' }],
  ['https://example.gcs-web.com/rss/events.xml', { key: 'gcs-web:events' }],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?category=Earnings',
    { key: 'gcs-web:news-releases-category' },
  ],
  [
    'https://example.gcs-web.com/rss/sec-filings.xml?sub_group=4',
    { key: 'gcs-web:sec-filings-group' },
  ],
]

const feedSizedCases: Array<FeedClaimCase> = [
  ['https://example.gcs-web.com/rss/news-releases.xml?items=15', { key: 'gcs-web:news-releases' }],
  ['https://example.gcs-web.com/rss/sec-filings.xml?items=15', { key: 'gcs-web:sec-filings' }],
  ['https://example.gcs-web.com/rss/events.xml?items=15', { key: 'gcs-web:events' }],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?category=Student+Loans&items=15',
    { key: 'gcs-web:news-releases-category' },
  ],
  [
    'https://example.gcs-web.com/rss/sec-filings.xml?items=15&sub_group=4',
    { key: 'gcs-web:sec-filings-group' },
  ],
]

const feedBuiltCases: Array<[GcsWebKey, string]> = [
  ['news-releases', 'https://example.gcs-web.com/rss/news-releases.xml'],
  ['sec-filings', 'https://example.gcs-web.com/rss/sec-filings.xml'],
  ['events', 'https://example.gcs-web.com/rss/events.xml'],
]

const feedCompanyDomainCases: Array<[GcsWebKey, string]> = [
  ['news-releases', 'https://www.example.com/rss/news-releases.xml'],
  ['sec-filings', 'https://www.example.com/rss/sec-filings.xml'],
  ['events', 'https://www.example.com/rss/events.xml'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.gcs-web.com/news-releases',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  ['https://gcs-web.com/', 'platform', { scheme: 'https' }],
  ['https://www.gcs-web.com/', 'platform', { scheme: 'https' }],
  ['https://example.gcs-web.com/', 'site', { host: 'example.gcs-web.com', scheme: 'https' }],
  [
    'http://example.gcs-web.com/news-releases',
    'site',
    { host: 'example.gcs-web.com', scheme: 'http' },
  ],
  [
    'https://example.gcs-web.com/rss/news-releases.xml',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  [
    'https://example.gcs-web.com/rss/sec-filings.xml?items=15&sub_group=4',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?category=Corporate%2FFinancial',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?items=15',
    'site',
    { host: 'example.gcs-web.com', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://investors.example.com/news',
  'https://www.example.gcs-web.com/',
  'https://example.com/',
  'https://investors.example.com/',
  'https://blog.example.org/2024/post',
  'https://www.example.com/investors/',
  'not-a-url',
]

const rootPageCases: Array<PageCase> = [
  [
    'https://investors.example.com/sites/g/files/knoqqb12345/files/css/css_abc.css',
    'asset',
    { bucket: 'knoqqb12345', root: 'https://investors.example.com' },
  ],
  [
    'https://www.investors.example.com/sites/g/files/knoqqb12345/files/logo.png',
    'asset',
    { bucket: 'knoqqb12345', root: 'https://investors.example.com' },
  ],
]

const refusedRootPageValues: Array<string> = [
  'https://investors.example.com/sites/g/files/example/files/logo.png',
  'https://ir.example.net/sites/g/files/knoqqb12345/files/logo.png',
  'https://investors.example.com/news',
]

describe('gcsWeb', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(gcsWeb.feeds.getFeedHint(value)).toEqual(expected)
    })

    it.each(feedSizedCases)(
      'should return the hint of %s, sized by an item count',
      (value, expected) => {
        expect(gcsWeb.feeds.getFeedHint(value)).toEqual(expected)
      },
    )

    it('should return the events hint for the events feed over http', () => {
      const value = 'http://example.gcs-web.com/rss/events.xml'
      const expected: FeedHint = { key: 'gcs-web:events' }

      expect(gcsWeb.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the SEC filings group hint for a filtered feed over http', () => {
      const value = 'http://example.gcs-web.com/rss/sec-filings.xml?items=15&sub_group=4'
      const expected: FeedHint = { key: 'gcs-web:sec-filings-group' }

      expect(gcsWeb.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the category hint for a category with an encoded slash', () => {
      const value =
        'https://example.gcs-web.com/rss/news-releases.xml?category=Corporate%2FFinancial'
      const expected: FeedHint = { key: 'gcs-web:news-releases-category' }

      expect(gcsWeb.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a news releases page', () => {
      const value = 'https://example.gcs-web.com/news-releases'

      expect(gcsWeb.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed name', () => {
      const value = 'https://example.gcs-web.com/rss/other.xml'

      expect(gcsWeb.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://gcs-web.com/rss/news-releases.xml'

      expect(gcsWeb.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.gcs-web.com/rss/news-releases.xml'

      expect(gcsWeb.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://www.example.gcs-web.com/rss/news-releases.xml'

      expect(gcsWeb.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a company domain', () => {
      const value = 'https://investors.example.com/rss/news-releases.xml'

      expect(gcsWeb.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuiltCases)('should build the %s feed of a company subdomain', (key, expected) => {
      const value = 'https://example.gcs-web.com/news-releases'
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
    })

    it.each(feedCompanyDomainCases)(
      'should build the %s feed from the origin of a company domain',
      (key, expected) => {
        const value = 'https://www.example.com/investors/'
        const pageFeeds = gcsWeb.feeds.forUrl(value)

        expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
      },
    )

    it('should keep the scheme of an http page', () => {
      const value = 'http://example.gcs-web.com/news-releases'
      const expected = 'http://example.gcs-web.com/rss/news-releases.xml'
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news-releases')).toBe(expected)
    })

    it('should build the news releases feed of a category', () => {
      const value = 'https://example.gcs-web.com/news-releases'
      const params = { category: 'Earnings' }
      const expected = 'https://example.gcs-web.com/rss/news-releases.xml?category=Earnings'
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news-releases-category', params)).toBe(expected)
    })

    it('should encode a space in a category', () => {
      const value = 'https://example.gcs-web.com/news-releases'
      const params = { category: 'Student Loans' }
      const expected = 'https://example.gcs-web.com/rss/news-releases.xml?category=Student%20Loans'
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news-releases-category', params)).toBe(expected)
    })

    it('should build the SEC filings feed of a group', () => {
      const value = 'https://example.gcs-web.com/sec-filings'
      const params = { group: '4' }
      const expected = 'https://example.gcs-web.com/rss/sec-filings.xml?sub_group=4'
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('sec-filings-group', params)).toBe(expected)
    })

    it('should return undefined for a category feed without a category', () => {
      const value = 'https://example.gcs-web.com/news-releases'
      const params = {}
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news-releases-category', params)).toBeUndefined()
    })

    it('should return undefined for a group feed without a group', () => {
      const value = 'https://example.gcs-web.com/sec-filings'
      const params = {}
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('sec-filings-group', params)).toBeUndefined()
    })

    it('should return undefined without the page of a site', () => {
      const value = 'news-releases'

      expect(gcsWeb.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the SEC filings feed with its hint', () => {
      const value = 'https://example.gcs-web.com/sec-filings'
      const expected: FeedEntry = {
        uri: 'https://example.gcs-web.com/rss/sec-filings.xml',
        hint: { key: 'gcs-web:sec-filings' },
      }
      const pageFeeds = gcsWeb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('sec-filings')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a category feed with its parameters sorted by name, keeping the item count', () => {
      const value = 'https://example.gcs-web.com/rss/news-releases.xml?items=15&category=Earnings'
      const expected =
        'https://example.gcs-web.com/rss/news-releases.xml?category=Earnings&items=15'

      expect(getMainFeedUrl(value, [gcsWeb])).toBe(expected)
    })

    it('should return undefined for a feed sized by an item count', () => {
      const value = 'https://example.gcs-web.com/rss/news-releases.xml?items=15'

      expect(getMainFeedUrl(value, [gcsWeb])).toBeUndefined()
    })

    it('should return undefined for a feed over http', () => {
      const value = 'http://example.gcs-web.com/rss/events.xml'

      expect(getMainFeedUrl(value, [gcsWeb])).toBeUndefined()
    })

    it('should return undefined for a feed on a company domain', () => {
      const value = 'https://investors.example.com/rss/news-releases.xml'

      expect(getMainFeedUrl(value, [gcsWeb])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = gcsWeb.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(gcsWeb.pages.read(value)).toBeUndefined()
    })

    it.each(rootPageCases)('should read %s as the %s page under its root', (value, key, params) => {
      const options = { root: 'https://investors.example.com' }
      const page: UrlMatch<string, UrlRow> | undefined = gcsWeb.pages.read(value, options)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedRootPageValues)('should return undefined for %s under its root', (value) => {
      const options = { root: 'https://investors.example.com' }

      expect(gcsWeb.pages.read(value, options)).toBeUndefined()
    })
  })
})
