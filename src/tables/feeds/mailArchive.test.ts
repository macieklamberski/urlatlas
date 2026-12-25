import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

describe('mailArchive', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(mailArchive, [value, expected], false)
    })

    it('should return undefined for a message page of a list', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/msg1.html'

      expect(mailArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the index page of a list', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/'

      expect(mailArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file with no list in front', () => {
      const value = 'https://www.mail-archive.com/maillist.xml'

      expect(mailArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a folder of a list', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/info/maillist.xml'

      expect(mailArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file extension that names no feed', () => {
      const value = 'https://mail-archive.com/alice@example.org/maillist.atom'

      expect(mailArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice@example.org/maillist.xml'

      expect(mailArchive.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file under a page of the site', () => {
      const value = 'https://www.mail-archive.com/faq/maillist.xml'

      expect(mailArchive.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the rss feed of the list a page is on', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/msg1.html'
      const params = { list: 'alice@example.org' }
      const expected = 'https://www.mail-archive.com/alice@example.org/maillist.xml'
      const feedUrl = mailArchive
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the rdf feed of the list a page is on', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/msg1.html'
      const params = { list: 'alice@example.org' }
      const expected = 'https://www.mail-archive.com/alice@example.org/maillist.rdf'
      const feedUrl = mailArchive
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rdf' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme and the apex host of the page', () => {
      const value = 'http://mail-archive.com/alice@example.org/'
      const params = { list: 'alice@example.org' }
      const expected = 'http://mail-archive.com/alice@example.org/maillist.xml'
      const feedUrl = mailArchive
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should write a percent-encoded at sign as the at sign', () => {
      const value = 'https://www.mail-archive.com/alice%40example.org/'
      const params = { list: 'alice%40example.org' }
      const expected = 'https://www.mail-archive.com/alice@example.org/maillist.xml'
      const feedUrl = mailArchive
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the list feed of a name without an at sign', () => {
      const value = 'https://www.mail-archive.com/faq/'
      const params = { list: 'faq' }
      const feedUrl = mailArchive
        .forSite(value)
        ?.getFeedUrl('list', { values: params, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return the rss feed with its format in the hint', () => {
      const value = 'https://www.mail-archive.com/alice@example.org/'
      const params = { list: 'alice@example.org' }
      const expected: FeedEntry = {
        uri: 'https://www.mail-archive.com/alice@example.org/maillist.xml',
        hint: { key: 'mail-archive:list', format: 'rss' },
      }
      const feed = mailArchive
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
      const feed = mailArchive
        .forSite(value)
        ?.getFeedEntry('list', { values: params, format: 'rdf' })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(mailArchive.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedUnchangedValues)('should keep %s', (value) => {
      expectMainFeedUrl(mailArchive, [value, value], false)
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice@example.org/maillist.xml'

      expect(mailArchive.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
