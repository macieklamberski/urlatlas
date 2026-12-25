import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { gcsWeb } from './gcsWeb.js'

type GcsWebKey = Parameters<typeof gcsWeb.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.gcs-web.com/rss/news-releases.xml', { key: 'gcs-web:news-releases' }],
  ['https://example.gcs-web.com/rss/sec-filings.xml', { key: 'gcs-web:sec-filings' }],
  ['https://example.gcs-web.com/rss/events.xml', { key: 'gcs-web:events' }],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?category=Earnings',
    { key: 'gcs-web:news-releases' },
  ],
  ['https://example.gcs-web.com/rss/sec-filings.xml?sub_group=4', { key: 'gcs-web:sec-filings' }],
]

const feedSizedCases: Array<FeedClaimCase> = [
  ['https://example.gcs-web.com/rss/news-releases.xml?items=15', { key: 'gcs-web:news-releases' }],
  ['https://example.gcs-web.com/rss/sec-filings.xml?items=15', { key: 'gcs-web:sec-filings' }],
  ['https://example.gcs-web.com/rss/events.xml?items=15', { key: 'gcs-web:events' }],
  [
    'https://example.gcs-web.com/rss/news-releases.xml?category=Student+Loans&items=15',
    { key: 'gcs-web:news-releases' },
  ],
  [
    'https://example.gcs-web.com/rss/sec-filings.xml?items=15&sub_group=4',
    { key: 'gcs-web:sec-filings' },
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

describe('gcsWeb', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(gcsWeb, [value, expected], false)
    })

    it.each(feedSizedCases)(
      'should return the hint of %s, sized by an item count',
      (value, expected) => {
        expectFeedHint(gcsWeb, [value, expected], false)
      },
    )

    it('should return the events hint for the events feed over http', () => {
      const value = 'http://example.gcs-web.com/rss/events.xml'
      const expected: FeedHint = { key: 'gcs-web:events' }

      expect(gcsWeb.getFeedHint(value)).toEqual(expected)
    })

    it('should return the SEC filings group hint for a filtered feed over http', () => {
      const value = 'http://example.gcs-web.com/rss/sec-filings.xml?items=15&sub_group=4'
      const expected: FeedHint = { key: 'gcs-web:sec-filings' }

      expect(gcsWeb.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a news releases page', () => {
      const value = 'https://example.gcs-web.com/news-releases'

      expect(gcsWeb.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed name', () => {
      const value = 'https://example.gcs-web.com/rss/other.xml'

      expect(gcsWeb.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://gcs-web.com/rss/news-releases.xml'

      expect(gcsWeb.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.gcs-web.com/rss/news-releases.xml'

      expect(gcsWeb.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a company domain', () => {
      const value = 'https://investors.example.com/rss/news-releases.xml'

      expect(gcsWeb.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuiltCases)('should build the %s feed of a company subdomain', (key, expected) => {
      const value = 'https://example.gcs-web.com/news-releases'
      const pageFeeds = gcsWeb.forSite(value)

      expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
    })

    it.each(feedCompanyDomainCases)(
      'should build the %s feed from the origin of a company domain',
      (key, expected) => {
        const value = 'https://www.example.com/investors/'
        const pageFeeds = gcsWeb.forSite(value)

        expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
      },
    )

    it('should keep the scheme of an http page', () => {
      const value = 'http://example.gcs-web.com/news-releases'
      const expected = 'http://example.gcs-web.com/rss/news-releases.xml'
      const pageFeeds = gcsWeb.forSite(value)

      expect(pageFeeds?.getFeedUrl('news-releases')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the SEC filings feed with its hint', () => {
      const value = 'https://example.gcs-web.com/sec-filings'
      const expected: FeedEntry = {
        uri: 'https://example.gcs-web.com/rss/sec-filings.xml',
        hint: { key: 'gcs-web:sec-filings' },
      }
      const pageFeeds = gcsWeb.forSite(value)

      expect(pageFeeds?.getFeedEntry('sec-filings')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write the whole feed for a category feed, which the server ignores', () => {
      const value = 'https://example.gcs-web.com/rss/news-releases.xml?category=Earnings'
      const expected = 'https://example.gcs-web.com/rss/news-releases.xml'

      expect(gcsWeb.getMainFeedUrl(value)).toBe(expected)
    })

    it('should write the whole feed for an SEC filings group, which the server ignores', () => {
      const value = 'https://example.gcs-web.com/rss/sec-filings.xml?sub_group=4'
      const expected = 'https://example.gcs-web.com/rss/sec-filings.xml'

      expect(gcsWeb.getMainFeedUrl(value)).toBe(expected)
    })

    it('should drop a category and keep the item count', () => {
      const value = 'https://example.gcs-web.com/rss/news-releases.xml?items=15&category=Earnings'
      const expected = 'https://example.gcs-web.com/rss/news-releases.xml?items=15'

      expect(gcsWeb.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a feed sized by an item count', () => {
      const value = 'https://example.gcs-web.com/rss/news-releases.xml?items=15'

      expect(gcsWeb.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a feed over http', () => {
      const value = 'http://example.gcs-web.com/rss/events.xml'

      expect(gcsWeb.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed on a company domain', () => {
      const value = 'https://investors.example.com/rss/news-releases.xml'

      expect(gcsWeb.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
