import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { dasauge } from './dasauge.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://dasauge.de/jobs/feed', { key: 'dasauge:jobs', format: 'atom' }],
  ['http://dasauge.ch/jobs/feed', { key: 'dasauge:jobs', format: 'atom' }],
  ['https://dasauge.co.uk/jobs/feed', { key: 'dasauge:jobs', format: 'atom' }],
  ['https://dasauge.com/workspaces/feed', { key: 'dasauge:workspaces', format: 'atom' }],
  ['https://dasauge.es/workspaces/feed/', { key: 'dasauge:workspaces', format: 'atom' }],
  ['https://dasauge.de/-alice/?rss', { key: 'dasauge:profile' }],
  ['https://dasauge.de/-alice/?rss=', { key: 'dasauge:profile' }],
  ['https://dasauge.de/-alice?rss', { key: 'dasauge:profile' }],
  ['https://dasauge.co.uk/-alice/?rss=', { key: 'dasauge:profile' }],
  ['https://dasauge.co.uk/-alice?rss', { key: 'dasauge:profile' }],
]

const pageCases: Array<PageCase> = [
  ['https://dasauge.de/', 'home', { host: 'dasauge.de', scheme: 'https' }],
  ['https://dasauge.co.uk/jobs/', 'home', { host: 'dasauge.co.uk', tail: 'jobs', scheme: 'https' }],
  [
    'https://www.dasauge.de/-alice/',
    'home',
    { host: 'www.dasauge.de', tail: '-alice', scheme: 'https' },
  ],
  ['http://dasauge.de', 'home', { host: 'dasauge.de', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://shop.dasauge.de/-alice/',
  'https://example.com/-alice/',
]

describe('dasauge', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(dasauge.feeds.getFeedHint(value)).toEqual(expected)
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

      expect(dasauge.feeds.getFeedUrl('jobs', value, 'atom')).toBe(expected)
    })

    it('should build the workspaces feed over http', () => {
      const value = {
        scheme: 'http',
        host: 'dasauge.co.uk',
      }
      const expected = 'http://dasauge.co.uk/workspaces/feed'

      expect(dasauge.feeds.getFeedUrl('workspaces', value, 'atom')).toBe(expected)
    })

    it('should build the feed of a profile', () => {
      const value = {
        scheme: 'https',
        host: 'dasauge.de',
        username: 'alice',
      }
      const expected = 'https://dasauge.de/-alice/?rss'

      expect(dasauge.feeds.getFeedUrl('profile', value)).toBe(expected)
    })

    it('should return undefined for the profile feed without a username', () => {
      const value = {
        scheme: 'https',
        host: 'dasauge.de',
      }

      expect(dasauge.feeds.getFeedUrl('profile', value)).toBeUndefined()
    })

    it('should return undefined for the jobs feed without a host', () => {
      const value = {}

      expect(dasauge.feeds.getFeedUrl('jobs', value, 'atom')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the jobs feed on the host of a profile page', () => {
      const value = 'https://dasauge.at/-carol-jones'
      const expected = 'https://dasauge.at/jobs/feed'
      const pageFeeds = dasauge.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('jobs', {}, 'atom')).toBe(expected)
    })

    it('should build the workspaces feed under the scheme of an http page', () => {
      const value = 'http://dasauge.de/'
      const expected = 'http://dasauge.de/workspaces/feed'
      const pageFeeds = dasauge.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('workspaces', {}, 'atom')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a profile feed with an empty rss value as its main URL', () => {
      const value = 'https://dasauge.de/-alice/?rss='
      const expected = 'https://dasauge.de/-alice/?rss'

      expect(getMainFeedUrl(value, [dasauge])).toBe(expected)
    })

    it('should return undefined for a profile feed already on its main URL', () => {
      const value = 'https://dasauge.de/-alice/?rss'

      expect(getMainFeedUrl(value, [dasauge])).toBeUndefined()
    })

    it('should return undefined for the jobs feed over http', () => {
      const value = 'http://dasauge.ch/jobs/feed'

      expect(getMainFeedUrl(value, [dasauge])).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/jobs/feed'

      expect(getMainFeedUrl(value, [dasauge])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = dasauge.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(dasauge.pages.read(value)).toBeUndefined()
    })
  })
})
