import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { goope } from './goope.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://r.goope.jp/example/feed.rss', { key: 'goope:news', format: 'rdf' }],
  ['http://r.goope.jp/example/feed.rss', { key: 'goope:news', format: 'rdf' }],
  ['https://r.goope.jp/example/t_123456/feed.rss', { key: 'goope:news', format: 'rdf' }],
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
  ['http://r.goope.jp/example/feed.rss', 'http://r.goope.jp/example/feed.rss'],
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

const feedLeftAloneUrls = [
  'https://r.goope.jp/example/feed.rss/',
  'https://r.goope.jp/example/t_123456/feed.rss/',
]

describe('goope', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(goope, [value, expected], false)
    })

    it('should return undefined for a page of a free site', () => {
      const value = 'https://r.goope.jp/example/info/1234567'

      expect(goope.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a member news path with no site in front', () => {
      const value = 'https://r.goope.jp/shokokai/member/feed.rss'

      expect(goope.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a news path with no site in front', () => {
      const value = 'https://r.goope.jp/feed.rss'

      expect(goope.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/feed.rss'

      expect(goope.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the member news feed of a custom domain', () => {
      const value = 'https://example.com/shokokai/member/feed.rss'

      expect(goope.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a template id that is not digits', () => {
      const value = 'https://r.goope.jp/example/t_modern/feed.rss'

      expect(goope.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/feed.rss'

      expect(goope.getFeedUrl('news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the member news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/shokokai/member/feed.rss'

      expect(goope.getFeedUrl('member-news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the association news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/shokokai/feed.rss'

      expect(goope.getFeedUrl('association-news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the news feed of a site on its own domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
      }
      const expected = 'http://example.com/feed.rss'

      expect(goope.getFeedUrl('news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the member news feed of a site on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/shokokai/member/feed.rss'

      expect(goope.getFeedUrl('member-news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the association news feed of a site on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/shokokai/feed.rss'

      expect(goope.getFeedUrl('association-news', { values: value, format: 'rdf' })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the news feed of a free site plain and under a template', () => {
      const value = {
        site: 'example',
        templateId: '123456',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://r.goope.jp/example/feed.rss',
          'https://r.goope.jp/example/t_123456/feed.rss',
        ],
        hint: {
          key: 'goope:news',
          format: 'rdf',
        },
      }

      expect(goope.getFeedSpellings('news', { values: value, format: 'rdf' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the news feed of a free site over http for a page over http', () => {
      const value = 'http://r.goope.jp/example/'
      const params = { site: 'example' }
      const expected = 'http://r.goope.jp/example/feed.rss'
      const pageFeeds = goope.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the news feed under the scheme of a custom domain page over http', () => {
      const value = 'http://example.com/info/1234567'
      const expected = 'http://example.com/feed.rss'
      const pageFeeds = goope.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { format: 'rdf' })).toBe(expected)
    })

    it('should build the plain member news feed for a template page of a custom domain', () => {
      const value = 'https://example.com/t_123456/shokokai/member/'
      const expected = 'https://example.com/shokokai/member/feed.rss'
      const pageFeeds = goope.forSite(value)

      expect(pageFeeds?.getFeedUrl('member-news', { format: 'rdf' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(goope.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(goope, [value, expected], false)
    })

    it('should return undefined for the news feed of a custom domain under a template', () => {
      const value = 'https://example.com/t_123456/feed.rss'

      expect(goope.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a template id that is not digits', () => {
      const value = 'https://r.goope.jp/example/t_modern/feed.rss'

      expect(goope.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
