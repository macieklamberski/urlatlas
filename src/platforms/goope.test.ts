import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase } from './cases.js'
import { goope } from './goope.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://r.goope.jp/example/feed.rss', { key: 'goope:news', format: 'rdf' }],
  ['http://r.goope.jp/example/feed.rss', { key: 'goope:news', format: 'rdf' }],
  ['https://r.goope.jp/example/feed.rss/', { key: 'goope:news', format: 'rdf' }],
  ['https://r.goope.jp/example/t_123456/feed.rss', { key: 'goope:news', format: 'rdf' }],
  ['https://r.goope.jp/example/t_123456/feed.rss/', { key: 'goope:news', format: 'rdf' }],
  [
    'https://r.goope.jp/example/shokokai/member/feed.rss',
    { key: 'goope:member-news', format: 'rdf' },
  ],
  [
    'https://r.goope.jp/example/t_123456/shokokai/member/feed.rss',
    { key: 'goope:member-news', format: 'rdf' },
  ],
  [
    'https://r.goope.jp/example/shokokai/feed.rss',
    { key: 'goope:association-news', format: 'rdf' },
  ],
  ['http://r.goope.jp/example/shokokai/feed.rss', { key: 'goope:association-news', format: 'rdf' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/feed.rss',
    { key: 'goope:association-news', format: 'rdf' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://r.goope.jp/example/feed.rss', 'https://r.goope.jp/example/feed.rss'],
  ['https://r.goope.jp/example/t_123456/feed.rss', 'https://r.goope.jp/example/feed.rss'],
  [
    'https://r.goope.jp/example/t_123456/shokokai/member/feed.rss',
    'https://r.goope.jp/example/shokokai/member/feed.rss',
  ],
  [
    'https://r.goope.jp/example/t_123456/shokokai/feed.rss',
    'https://r.goope.jp/example/shokokai/feed.rss',
  ],
]

describe('goope', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(goope.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a page of a free site', () => {
      const value = 'https://r.goope.jp/example/info/1234567'

      expect(goope.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a member news path with no site in front', () => {
      const value = 'https://r.goope.jp/shokokai/member/feed.rss'

      expect(goope.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news path with no site in front', () => {
      const value = 'https://r.goope.jp/feed.rss'

      expect(goope.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/feed.rss'

      expect(goope.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the member news feed of a custom domain', () => {
      const value = 'https://example.com/shokokai/member/feed.rss'

      expect(goope.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a template id that is not digits', () => {
      const value = 'https://r.goope.jp/example/t_modern/feed.rss'

      expect(goope.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/feed.rss'

      expect(goope.feeds.getFeedUrl('news', value, 'rdf')).toBe(expected)
    })

    it('should build the member news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/shokokai/member/feed.rss'

      expect(goope.feeds.getFeedUrl('member-news', value, 'rdf')).toBe(expected)
    })

    it('should build the association news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/shokokai/feed.rss'

      expect(goope.feeds.getFeedUrl('association-news', value, 'rdf')).toBe(expected)
    })

    it('should build the news feed of a site on its own domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
      }
      const expected = 'http://example.com/feed.rss'

      expect(goope.feeds.getFeedUrl('news', value, 'rdf')).toBe(expected)
    })

    it('should build the member news feed of a site on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/shokokai/member/feed.rss'

      expect(goope.feeds.getFeedUrl('member-news', value, 'rdf')).toBe(expected)
    })

    it('should build the association news feed of a site on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/shokokai/feed.rss'

      expect(goope.feeds.getFeedUrl('association-news', value, 'rdf')).toBe(expected)
    })

    it('should return undefined for the news feed without a site or a host', () => {
      const value = {}

      expect(goope.feeds.getFeedUrl('news', value, 'rdf')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the news feed of a free site plain and under a template', () => {
      const value = {
        site: 'example',
        templateId: '123456',
      }
      const expected: FeedEntry = {
        uri: [
          'https://r.goope.jp/example/feed.rss',
          'https://r.goope.jp/example/t_123456/feed.rss',
        ],
        hint: {
          key: 'goope:news',
          format: 'rdf',
        },
      }

      expect(goope.feeds.getFeedSpellings('news', value, 'rdf')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the news feed of a free site over https for a page over http', () => {
      const value = 'http://r.goope.jp/example/'
      const params = { site: 'example' }
      const expected = 'https://r.goope.jp/example/feed.rss'
      const pageFeeds = goope.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news', params, 'rdf')).toBe(expected)
    })

    it('should build the news feed under the scheme of a custom domain page over http', () => {
      const value = 'http://example.com/info/1234567'
      const expected = 'http://example.com/feed.rss'
      const pageFeeds = goope.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('news', {}, 'rdf')).toBe(expected)
    })

    it('should build the plain member news feed for a template page of a custom domain', () => {
      const value = 'https://example.com/t_123456/shokokai/member/'
      const expected = 'https://example.com/shokokai/member/feed.rss'
      const pageFeeds = goope.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('member-news', {}, 'rdf')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [goope])).toBe(expected)
    })

    it('should return undefined for a news feed already on its main URL', () => {
      const value = 'https://r.goope.jp/example/feed.rss'

      expect(getMainFeedUrl(value, [goope])).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain under a template', () => {
      const value = 'https://example.com/t_123456/feed.rss'

      expect(getMainFeedUrl(value, [goope])).toBeUndefined()
    })

    it('should return undefined for a template id that is not digits', () => {
      const value = 'https://r.goope.jp/example/t_modern/feed.rss'

      expect(getMainFeedUrl(value, [goope])).toBeUndefined()
    })
  })
})
