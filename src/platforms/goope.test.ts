import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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

const feedLeftAloneUrls = [
  'https://r.goope.jp/example/feed.rss/',
  'https://r.goope.jp/example/t_123456/feed.rss/',
]

const pageCases: Array<PageCase> = [
  ['https://r.goope.jp/example/info/1234567', 'site', { site: 'example' }],
  ['https://r.goope.jp/example/t_123456/menu', 'site', { site: 'example' }],
  ['https://r.goope.jp/example/shokokai/member/info/', 'members', { site: 'example' }],
  ['https://r.goope.jp/', 'platform', { label: 'r', domain: 'goope.jp', scheme: 'https' }],
  ['https://admin.goope.jp/', 'platform', { label: 'admin', domain: 'goope.jp', scheme: 'https' }],
  ['https://r.goope.jp/example', 'site', { site: 'example' }],
  ['https://goope.jp/', 'platform', { scheme: 'https' }],
  ['https://r.goope.jp/example/shokokai/', 'association', { site: 'example' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/',
    'association',
    { site: 'example', templateId: '123456' },
  ],
  ['http://r.goope.jp/example/', 'site', { site: 'example' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/member/feed.rss',
    'members',
    { site: 'example', templateId: '123456' },
  ],
  [
    'https://r.goope.jp/example/t_123456/shokokai/feed.rss',
    'association',
    { site: 'example', templateId: '123456' },
  ],
  ['https://r.goope.jp/qr/example', 'qr', {}],
  ['https://r.goope.jp/img/icon/rss2.png', 'site', { site: 'img' }],
  ['https://cdn.goope.jp/12345/5ff7f4b32d656.ico', 'asset', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/info/1234567',
  'https://example.com/t_123456',
  'https://example.com/shokokai/member/2/',
  'https://example.com/shokokai/',
  'https://example.com/',
  'http://example.com/info/1234567',
  'https://example.com/t_123456/',
  'https://example.com/t_123456/shokokai/member/',
  'not-a-url',
]

const rootPageCases: Array<PageCase> = [
  ['https://r.goope.jp/example/info/1234567', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  ['https://r.goope.jp/example/t_123456/menu', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  [
    'https://r.goope.jp/example/shokokai/member/info/',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  ['https://r.goope.jp/', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  ['https://admin.goope.jp/', 'site', { scheme: 'https', host: 'admin.goope.jp' }],
  ['https://r.goope.jp/example', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  ['https://goope.jp/', 'site', { scheme: 'https', host: 'goope.jp' }],
  ['https://r.goope.jp/example/shokokai/', 'site', { scheme: 'https', host: 'r.goope.jp' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  ['http://r.goope.jp/example/', 'site', { scheme: 'http', host: 'r.goope.jp' }],
  [
    'https://r.goope.jp/example/t_123456/shokokai/member/feed.rss',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  [
    'https://r.goope.jp/example/t_123456/shokokai/feed.rss',
    'site',
    { scheme: 'https', host: 'r.goope.jp' },
  ],
  ['https://example.com/info/1234567', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/t_123456', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/shokokai/member/2/', 'members', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/shokokai/', 'association', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['http://example.com/info/1234567', 'site', { scheme: 'http', host: 'example.com' }],
  ['https://example.com/t_123456/', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/t_123456/shokokai/member/',
    'members',
    { templateId: '123456', scheme: 'https', host: 'example.com' },
  ],
]

describe('goope', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = goope.feeds.readUrl(value)

      expect(goope.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

      expect(goope.feeds.getFeedUrl('news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the member news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/shokokai/member/feed.rss'

      expect(goope.feeds.getFeedUrl('member-news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the association news feed of a free site', () => {
      const value = { site: 'example' }
      const expected = 'https://r.goope.jp/example/shokokai/feed.rss'

      expect(goope.feeds.getFeedUrl('association-news', { values: value, format: 'rdf' })).toBe(
        expected,
      )
    })

    it('should build the news feed of a site on its own domain over http', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
      }
      const expected = 'http://example.com/feed.rss'

      expect(goope.feeds.getFeedUrl('news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the member news feed of a site on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/shokokai/member/feed.rss'

      expect(goope.feeds.getFeedUrl('member-news', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the association news feed of a site on its own domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/shokokai/feed.rss'

      expect(goope.feeds.getFeedUrl('association-news', { values: value, format: 'rdf' })).toBe(
        expected,
      )
    })

    it('should return undefined for the news feed without a site or a host', () => {
      const value = {}

      expect(goope.feeds.getFeedUrl('news', { values: value, format: 'rdf' })).toBeUndefined()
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

      expect(goope.feeds.getFeedSpellings('news', { values: value, format: 'rdf' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the news feed of a free site over https for a page over http', () => {
      const value = 'http://r.goope.jp/example/'
      const params = { site: 'example' }
      const expected = 'https://r.goope.jp/example/feed.rss'
      const pageFeeds = goope.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { values: params, format: 'rdf' })).toBe(expected)
    })

    it('should build the news feed under the scheme of a custom domain page over http', () => {
      const value = 'http://example.com/info/1234567'
      const expected = 'http://example.com/feed.rss'
      const pageFeeds = goope.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news', { format: 'rdf' })).toBe(expected)
    })

    it('should build the plain member news feed for a template page of a custom domain', () => {
      const value = 'https://example.com/t_123456/shokokai/member/'
      const expected = 'https://example.com/shokokai/member/feed.rss'
      const pageFeeds = goope.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('member-news', { format: 'rdf' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [goope])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = goope.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [goope])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a news feed already on its main URL', () => {
      const value = 'https://r.goope.jp/example/feed.rss'

      expect(getMainFeedUrl(value, [goope])).toBe(value)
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

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = goope.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(goope.pages.readUrl(value)).toBeUndefined()
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = goope.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it('should read a capitalized route word', () => {
      const value = 'https://r.goope.jp/example/Shokokai/member/info/'
      const page = goope.pages.readUrl(value)

      expect(page?.key).toBe('members')
      expect(page?.isLenientMatch).toBe(true)
      expect(page?.values).toEqual({ site: 'example' })
    })
  })
})
