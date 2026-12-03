import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { dasauge } from './dasauge.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://dasauge.de/jobs/feed', { key: 'dasauge:jobs', format: 'atom' }],
  ['http://dasauge.ch/jobs/feed', { key: 'dasauge:jobs', format: 'atom' }],
  ['https://dasauge.co.uk/jobs/feed', { key: 'dasauge:jobs', format: 'atom' }],
  ['https://dasauge.com/workspaces/feed', { key: 'dasauge:workspaces', format: 'atom' }],
  ['https://dasauge.de/-alice/?rss', { key: 'dasauge:profile' }],
  ['https://dasauge.de/-alice/?rss=', { key: 'dasauge:profile' }],
  ['https://dasauge.co.uk/-alice/?rss=', { key: 'dasauge:profile' }],
]

const feedLeftAloneUrls = [
  'https://dasauge.es/workspaces/feed/',
  'https://dasauge.de/-alice?rss',
  'https://dasauge.co.uk/-alice?rss',
]

const pageCases: Array<PageCase> = [
  ['https://dasauge.de/', 'home', { host: 'dasauge.de', scheme: 'https' }],
  ['https://dasauge.co.uk/jobs/', 'home', { host: 'dasauge.co.uk', scheme: 'https' }],
  ['http://dasauge.de', 'home', { host: 'dasauge.de', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.dasauge.de/-alice/', 'home', { host: 'dasauge.de', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://shop.dasauge.de/-alice/',
  'https://example.com/-alice/',
]

describe('dasauge', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = dasauge.feeds.readUrl(value)

      expect(dasauge.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the news feed', () => {
      const value = 'https://dasauge.de/news/feed'

      expect(dasauge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://dasauge.de/-alice/'

      expect(dasauge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss query with a value', () => {
      const value = 'https://dasauge.de/-alice/?rss=1'

      expect(dasauge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a directory listing feed', () => {
      const value = 'https://dasauge.de/profile/fotografen/?rss='

      expect(dasauge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a subdomain', () => {
      const value = 'https://shop.dasauge.de/jobs/feed'

      expect(dasauge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/-alice/?rss'

      expect(dasauge.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the jobs feed', () => {
      const value = {
        scheme: 'https',
        host: 'dasauge.de',
      }
      const expected = 'https://dasauge.de/jobs/feed'

      expect(dasauge.feeds.getFeedUrl('jobs', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the workspaces feed over http', () => {
      const value = {
        scheme: 'http',
        host: 'dasauge.co.uk',
      }
      const expected = 'http://dasauge.co.uk/workspaces/feed'

      expect(dasauge.feeds.getFeedUrl('workspaces', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the feed of a profile', () => {
      const value = {
        scheme: 'https',
        host: 'dasauge.de',
        username: 'alice',
      }
      const expected = 'https://dasauge.de/-alice/?rss'

      expect(dasauge.feeds.getFeedUrl('profile', { values: value })).toBe(expected)
    })

    it('should return undefined for the profile feed without a username', () => {
      const value = {
        scheme: 'https',
        host: 'dasauge.de',
      }

      expect(dasauge.feeds.getFeedUrl('profile', { values: value })).toBeUndefined()
    })

    it('should return undefined for the jobs feed without a host', () => {
      const value = {}

      expect(dasauge.feeds.getFeedUrl('jobs', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the jobs feed on the host of a profile page', () => {
      const value = 'https://dasauge.at/-carol-jones'
      const expected = 'https://dasauge.at/jobs/feed'
      const pageFeeds = dasauge.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('jobs', { format: 'atom' })).toBe(expected)
    })

    it('should build the workspaces feed under the scheme of an http page', () => {
      const value = 'http://dasauge.de/'
      const expected = 'http://dasauge.de/workspaces/feed'
      const pageFeeds = dasauge.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('workspaces', { format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [dasauge])).toBeUndefined()
    })

    it('should write a profile feed with an empty rss value as its main URL', () => {
      const value = 'https://dasauge.de/-alice/?rss='
      const expected = 'https://dasauge.de/-alice/?rss'

      expect(getMainFeedUrl(value, [dasauge])).toBe(expected)
    })

    it('should keep a profile feed already on its main URL', () => {
      const value = 'https://dasauge.de/-alice/?rss'

      expect(getMainFeedUrl(value, [dasauge])).toBe(value)
    })

    it('should keep the jobs feed over http', () => {
      const value = 'http://dasauge.ch/jobs/feed'

      expect(getMainFeedUrl(value, [dasauge])).toBe(value)
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/jobs/feed'

      expect(getMainFeedUrl(value, [dasauge])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = dasauge.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(dasauge.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = dasauge.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
