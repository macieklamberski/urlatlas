import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { powerpress } from './powerpress.js'

const feedValues: Array<string> = [
  'https://example.com/feed/podcast/',
  'https://example.com/feed/podcast',
  'https://example.com/blog/feed/podcast/',
]

const privateKeyCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/feed/podcast/?wpmfeedkey=1;0123456789abcdef0123456789abcdef',
    'https://example.com/feed/podcast/',
  ],
  [
    'https://example.com/feed/podcast/?feedkey=0123456789abcdef',
    'https://example.com/feed/podcast/',
  ],
  [
    'https://example.com/feed/podcast/?%20feedkey=0123456789abcdef',
    'https://example.com/feed/podcast/',
  ],
  [
    'https://example.com/feed/podcast/?paged=2&wpmfeedkey=1;0123456789abcdef&key=B',
    'https://example.com/feed/podcast/?paged=2&key=B',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/blog/?powerpress_pinw=123-podcast',
    'player',
    { episode: '123-podcast', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/?powerpress_pinw=123-podcast',
    'player',
    { episode: '123-podcast', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/blog/2024/01/episode-1/']

describe('powerpress', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(powerpress.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/podcast/'

      expect(powerpress.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the podcast feed under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/podcast/'

      expect(powerpress.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should build the podcast feed under a base with a trailing slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/podcast/'

      expect(powerpress.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the podcast feed with its hint at the origin of an episode page', () => {
      const value = 'https://example.com/an-episode/'
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/podcast/',
        hint: { key: 'powerpress:podcast' },
      }
      const pageFeeds = powerpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('podcast')).toEqual(expected)
    })

    it('should build the podcast feed under a base the caller names', () => {
      const value = 'https://example.com/blog/an-episode/'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/podcast/'
      const pageFeeds = powerpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast', { values: params })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/an-episode/'
      const expected = 'http://example.com/feed/podcast/'
      const pageFeeds = powerpress.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('podcast')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a podcast feed over http', () => {
      const value = 'http://example.com/feed/podcast/'

      expect(getMainFeedUrl(value, [powerpress])).toBeUndefined()
    })

    it.each(privateKeyCases)('should drop the private key of %s', (value, expected) => {
      expect(powerpress.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(powerpress.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(powerpress.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/blog/?Powerpress_pinw=123-podcast'
      const options = { isAnyHost: true }
      const page = powerpress.pages.readUrl(value, options)

      expect(page?.key).toBe('player')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
