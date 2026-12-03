import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { statuspage } from './statuspage.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.statuspage.io/history.rss', { key: 'statuspage:history', format: 'rss' }],
  ['https://example.statuspage.io/history.atom', { key: 'statuspage:history', format: 'atom' }],
  ['http://example.statuspage.io/history.atom', { key: 'statuspage:history', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.example.statuspage.io/history.rss', { key: 'statuspage:history', format: 'rss' }],
]

const feedMainUrls = [
  'https://example.statuspage.io/history.rss',
  'http://example.statuspage.io/history.atom',
]

const feedLeftAloneUrls = [
  'http://example.statuspage.io/history.rss/',
  'https://example.statuspage.io/incidents/abc123def456',
  'http://status.example.com/history.rss',
]

describe('statuspage', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = statuspage.feeds.readUrl(value)

      expect(statuspage.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a page on a status page subdomain', () => {
      const value = 'https://example.statuspage.io/incidents/abc123def456'

      expect(statuspage.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the history page', () => {
      const value = 'https://example.statuspage.io/history'

      expect(statuspage.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below another path', () => {
      const value = 'https://example.statuspage.io/incidents/history.rss'

      expect(statuspage.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://status.example.com/history.rss'

      expect(statuspage.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://statuspage.io/history.rss'

      expect(statuspage.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.statuspage.io/history.atom'

      expect(statuspage.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://status.example.statuspage.io/history.rss'

      expect(statuspage.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(statuspage.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS history feed of the status page an incident is on', () => {
      const value = 'https://example.statuspage.io/incidents/abc123def456'
      const params = {}
      const expected = 'https://example.statuspage.io/history.rss'
      const pageFeeds = statuspage.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('history', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom history feed of the status page an incident is on', () => {
      const value = 'https://example.statuspage.io/incidents/abc123def456'
      const params = {}
      const expected = 'https://example.statuspage.io/history.atom'
      const pageFeeds = statuspage.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('history', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS history feed of a status page on a custom domain', () => {
      const value = 'https://status.example.com/incidents/abc123def456'
      const params = {}
      const expected = 'https://status.example.com/history.rss'
      const pageFeeds = statuspage.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('history', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http status page', () => {
      const value = 'http://example.org/'
      const params = {}
      const expected = 'http://example.org/history.atom'
      const pageFeeds = statuspage.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('history', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined without a page', () => {
      const value = {}
      const feedUrl = statuspage.feeds.getFeedUrl('history', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom history feed with its hint', () => {
      const value = 'https://status.example.com/'
      const params = {}
      const expected: FeedEntry = {
        uri: 'https://status.example.com/history.atom',
        hint: { key: 'statuspage:history', format: 'atom' },
      }
      const pageFeeds = statuspage.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('history', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = statuspage.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [statuspage])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [statuspage])).toBeUndefined()
    })
  })
})
