import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { mailArchive } from './mailArchive.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://www.mail-archive.com/alice@example.org/maillist.xml',
    { key: 'mail-archive:list', format: 'rss' },
  ],
  [
    'https://mail-archive.com/alice@lists.example.org/maillist.xml',
    { key: 'mail-archive:list', format: 'rss' },
  ],
  [
    'http://www.mail-archive.com/alice@example.org/maillist.xml',
    { key: 'mail-archive:list', format: 'rss' },
  ],
  [
    'https://www.mail-archive.com/alice%40example.org/maillist.xml',
    { key: 'mail-archive:list', format: 'rss' },
  ],
  [
    'https://mail-archive.com/alice@example.org/maillist.rdf',
    { key: 'mail-archive:list', format: 'rdf' },
  ],
  [
    'http://mail-archive.com/alice@example.org/maillist.rdf',
    { key: 'mail-archive:list', format: 'rdf' },
  ],
]

const feedLeftAloneUrls = ['https://mail-archive.com/alice@example.org/maillist.xml/']

const feedUnchangedValues: Array<string> = [
  'https://www.mail-archive.com/alice@example.org/maillist.xml',
  'http://www.mail-archive.com/alice@example.org/maillist.xml',
  'https://mail-archive.com/alice@example.org/maillist.xml',
  'https://mail-archive.com/alice@example.org/maillist.rdf',
]

const pageCases: Array<PageCase> = [
  [
    'https://www.mail-archive.com/alice@example.org/',
    'list',
    { host: 'www.mail-archive.com', list: 'alice@example.org', scheme: 'https' },
  ],
  [
    'https://www.mail-archive.com/alice@example.org/msg43000.html',
    'list',
    {
      host: 'www.mail-archive.com',
      list: 'alice@example.org',
      scheme: 'https',
    },
  ],
  [
    'https://mail-archive.com/alice@lists.example.org/info.html',
    'list',
    {
      host: 'mail-archive.com',
      list: 'alice@lists.example.org',
      scheme: 'https',
    },
  ],
  [
    'https://www.mail-archive.com/alice%40example.org/',
    'list',
    { host: 'www.mail-archive.com', list: 'alice@example.org', scheme: 'https' },
  ],
  [
    'https://www.mail-archive.com/a%20b@example.org/msg1.html',
    'list',
    { host: 'www.mail-archive.com', list: 'a b@example.org', scheme: 'https' },
  ],
  [
    'https://www.mail-archive.com/dev%2Fnull@example.org/',
    'list',
    { host: 'www.mail-archive.com', list: 'dev/null@example.org', scheme: 'https' },
  ],
  [
    'http://www.mail-archive.com/alice@example.org/msg1.html',
    'list',
    { host: 'www.mail-archive.com', list: 'alice@example.org', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.mail-archive.com/faq.html',
  'https://www.mail-archive.com/faq/',
  'https://www.mail-archive.com/search?l=alice@example.org&q=key',
  'https://www.mail-archive.com/',
  'https://example.com/alice@example.org/',
  'not-a-url',
]

describe('mailArchive', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = mailArchive.feeds.readUrl(value)

      expect(mailArchive.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a message page of a list', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/msg1.html'

      expect(mailArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the index page of a list', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/'

      expect(mailArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file with no list in front', () => {
      const value = 'https://www.mail-archive.com/maillist.xml'

      expect(mailArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a folder of a list', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/info/maillist.xml'

      expect(mailArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file extension that names no feed', () => {
      const value = 'https://mail-archive.com/alice@example.org/maillist.atom'

      expect(mailArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice@example.org/maillist.xml'

      expect(mailArchive.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file under a page of the site', () => {
      const value = 'https://www.mail-archive.com/faq/maillist.xml'

      expect(mailArchive.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the list feed without a page', () => {
      const value = { list: 'alice@example.org' }

      expect(mailArchive.feeds.getFeedUrl('list', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the rss feed of the list a page is on', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/msg1.html'
      const params = { list: 'alice@example.org' }
      const expected = 'https://www.mail-archive.com/alice@example.org/maillist.xml'
      const feedUrl = mailArchive.feeds
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the rdf feed of the list a page is on', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/msg1.html'
      const params = { list: 'alice@example.org' }
      const expected = 'https://www.mail-archive.com/alice@example.org/maillist.rdf'
      const feedUrl = mailArchive.feeds
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme and the apex host of the page', () => {
      const value = 'http://mail-archive.com/alice@example.org/'
      const params = { list: 'alice@example.org' }
      const expected = 'http://mail-archive.com/alice@example.org/maillist.xml'
      const feedUrl = mailArchive.feeds
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should write a percent-encoded at sign as the at sign', () => {
      const value = 'https://www.mail-archive.com/alice%40example.org/'
      const params = { list: 'alice%40example.org' }
      const expected = 'https://www.mail-archive.com/alice@example.org/maillist.xml'
      const feedUrl = mailArchive.feeds
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the list feed of a name without an at sign', () => {
      const value = 'https://www.mail-archive.com/faq/'
      const params = { list: 'faq' }
      const feedUrl = mailArchive.feeds
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the list feed without a list', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/'
      const feedUrl = mailArchive.feeds.forSite(value)?.getFeedUrl('list', { format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return the rss feed with its format in the hint', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/'
      const params = { list: 'alice@example.org' }
      const expected: FeedEntry = {
        uri: 'https://www.mail-archive.com/alice@example.org/maillist.xml',
        hint: { key: 'mail-archive:list', format: 'rss' },
      }
      const feed = mailArchive.feeds
        .forSite(value)
        ?.getFeedEntry('list', { values: params, format: 'rss' })

      expect(feed).toEqual(expected)
    })

    it('should return the rdf feed with its format in the hint', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/'
      const params = { list: 'alice@example.org' }
      const expected: FeedEntry = {
        uri: 'https://www.mail-archive.com/alice@example.org/maillist.rdf',
        hint: { key: 'mail-archive:list', format: 'rdf' },
      }
      const feed = mailArchive.feeds
        .forSite(value)
        ?.getFeedEntry('list', { values: params, format: 'rdf' })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [mailArchive])).toBeUndefined()
    })

    it.each(feedUnchangedValues)('should keep %s', (value) => {
      const exactRead = mailArchive.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [mailArchive])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice@example.org/maillist.xml'

      expect(getMainFeedUrl(value, [mailArchive])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = mailArchive.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(mailArchive.pages.readUrl(value)).toBeUndefined()
    })
  })
})
