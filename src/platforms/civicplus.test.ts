import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { civicplus } from './civicplus.js'

type CivicplusKey = Parameters<typeof civicplus.feeds.getFeedUrl>[0]

const feedBuiltCases: Array<[CivicplusKey, string]> = [
  ['news-flash', 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml'],
  ['blog', 'https://example.com/RSSFeed.aspx?ModID=51&CID=All-blog.xml'],
  ['photo-gallery', 'https://example.com/RSSFeed.aspx?ModID=53&CID=All-0'],
  ['calendar', 'https://example.com/RSSFeed.aspx?ModID=58&CID=All-calendar.xml'],
  ['alert-center', 'https://example.com/RSSFeed.aspx?ModID=63&CID=All-0'],
  ['real-estate', 'https://example.com/RSSFeed.aspx?ModID=64&CID=All-0'],
  ['agenda-center', 'https://example.com/RSSFeed.aspx?ModID=65&CID=All-0'],
  ['jobs', 'https://example.com/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False'],
  ['media-center', 'https://example.com/RSSFeed.aspx?ModID=92&CID=All-civicmedia.xml'],
  ['pages', 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'],
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/Areas/Layout/Assets/Scripts/Search.js',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'http://www.example.org/areas/layout/assets/scripts/search.js',
    'asset',
    { scheme: 'http', host: 'www.example.org' },
  ],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.com/Areas/Layout/Scripts/Search.js',
  'https://example.com/',
  'not-a-url',
]

describe('civicplus', () => {
  describe('getFeedUrl', () => {
    it.each(feedBuiltCases)('should build the %s feed of a site', (key, expected) => {
      const value = 'https://example.com/CivicAlerts.aspx'
      const pageFeeds = civicplus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl(key)).toBe(expected)
    })

    it('should keep the scheme and the host of the page', () => {
      const value = 'http://www.example.org/Jobs.aspx'
      const expected = 'http://www.example.org/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False'
      const pageFeeds = civicplus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('jobs')).toBe(expected)
    })

    it('should leave out the query of the page', () => {
      const value = 'https://example.com/QuickLinks.aspx?CID=5'
      const expected = 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'
      const pageFeeds = civicplus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('pages')).toBe(expected)
    })

    it('should build the feed at the root for a page in a folder', () => {
      const value = 'https://example.com/departments/parks/index.php'
      const expected = 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'
      const pageFeeds = civicplus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('pages')).toBe(expected)
    })

    it('should return undefined without the page of a site', () => {
      const value = 'pages'

      expect(civicplus.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the news flash feed with its hint', () => {
      const value = 'https://example.com/CivicAlerts.aspx'
      const expected: FeedEntry = {
        uri: 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml',
        hint: { key: 'civicplus:news-flash' },
      }
      const pageFeeds = civicplus.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('news-flash')).toEqual(expected)
    })
  })

  describe('getFeedHint', () => {
    it('should return undefined for a news flash feed, which no host names as CivicPlus', () => {
      const value = 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml'

      expect(civicplus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a pages feed as the table builds it', () => {
      const value = 'https://example.com/RSSFeed.aspx?ModID=76&CID=All-0'

      expect(civicplus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a module page', () => {
      const value = 'https://example.com/CivicAlerts.aspx'

      expect(civicplus.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a site of its own domain', () => {
      const value = 'https://example.com/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml'

      expect(getMainFeedUrl(value, [civicplus])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = civicplus.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
      const options = { isAnyHost: true }

      expect(civicplus.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://example.com/AReas/Layout/Assets/Scripts/Search.js'
      const options = { isAnyHost: true }
      const page = civicplus.pages.readUrl(value, options)

      expect(page?.key).toBe('asset')
      expect(page?.isLenientMatch).toBe(true)
      expect(page?.values).toEqual({ scheme: 'https', host: 'example.com' })
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s on any host as the %s page',
        (value, key, params) => {
          const options = { isAnyHost: true }
          const page: UrlMatch<string, UrlRow> | undefined = civicplus.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
