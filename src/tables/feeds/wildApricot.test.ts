import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { wildApricot } from './wildApricot.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.wildapricot.org/page-12345/BlogPost/67890/RSS', { key: 'wild-apricot:blog' }],
  [
    'https://alice.wildapricot.org/page-12345/EventModule/67890/RSS',
    { key: 'wild-apricot:events' },
  ],
  ['https://alice.wildapricot.org/page-12345/RSS', { key: 'wild-apricot:page' }],
  ['http://alice.wildapricot.org/page-12345/RSS', { key: 'wild-apricot:page' }],
  ['https://alice.wildapricot.org/RSS', { key: 'wild-apricot:page' }],
  ['https://alice.wildapricot.org/news/RSS', { key: 'wild-apricot:page' }],
  ['http://alice.wildapricot.org/news/RSS', { key: 'wild-apricot:page' }],
  ['https://alice.wildapricot.org/widget/RSS', { key: 'wild-apricot:page' }],
  ['https://alice.wildapricot.org/widget/Events/RSS', { key: 'wild-apricot:page' }],
  ['https://alice.wildapricot.org/widget/page-12345/RSS', { key: 'wild-apricot:page' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'https://alice.wildapricot.org/page-12345/EventModule/67890/rss',
    { key: 'wild-apricot:events' },
  ],
]

const feedLeftAloneUrls = ['http://example.com/page-12345/BlogPost/67890/RSS']

const builtFeedUrls = ['https://txand.wildapricot.org/news/RSS']

describe('wildApricot', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(wildApricot, [value, expected], false)
    })

    it('should return undefined for a friendly path feed on a custom domain', () => {
      const value = 'https://example.com/news/RSS'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page feed on a custom domain', () => {
      const value = 'https://example.com/page-12345/RSS'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a module feed on a custom domain', () => {
      const value = 'https://example.com/page-12345/BlogPost/67890/RSS'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog post page', () => {
      const value = 'https://alice.wildapricot.org/page-12345/BlogPost/67890'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page under its friendly path', () => {
      const value = 'https://alice.wildapricot.org/news'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed of a module no row lists', () => {
      const value = 'https://alice.wildapricot.org/page-12345/Other/67890/RSS'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.wildapricot.org/page-12345/BlogPost/67890/RSS'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://wildapricot.org/page-12345/RSS'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.alice.wildapricot.org/page-12345/RSS'

      expect(wildApricot.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(wildApricot, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = wildApricot.readUrl(value)
      const built = feed && wildApricot.getFeedUrl(feed.key, { values: feed.values })

      expect(built).toBe(value)
    })

    it('should build the feed of a blog module under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: '12345',
        id: '67890',
      }
      const expected = 'https://example.com/page-12345/BlogPost/67890/RSS'

      expect(wildApricot.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of an events module under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: '12345',
        id: '67890',
      }
      const expected = 'https://example.com/page-12345/EventModule/67890/RSS'

      expect(wildApricot.getFeedUrl('events', { values: value })).toBe(expected)
    })

    it('should build the feed of a blog module under its path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: ['news'],
      }
      const expected = 'https://example.com/news/RSS'

      expect(wildApricot.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of an events module under its path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: ['Events'],
      }
      const expected = 'https://example.com/Events/RSS'

      expect(wildApricot.getFeedUrl('events', { values: value })).toBe(expected)
    })

    it('should build the feed of a module under a path of several segments', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: ['about', 'news'],
      }
      const expected = 'https://example.com/about/news/RSS'

      expect(wildApricot.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a blog on the home page under the root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/RSS'

      expect(wildApricot.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        scheme: 'https',
        host: 'alice.wildapricot.org',
        page: '12345',
        id: '67890',
      }
      const expected = 'https://alice.wildapricot.org/page-12345/BlogPost/67890/RSS'

      expect(wildApricot.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of an events module with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        page: '12345',
        id: '67890',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/page-12345/EventModule/67890/RSS',
        hint: { key: 'wild-apricot:events' },
      }

      expect(wildApricot.getFeedEntry('events', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed of a blog module at the origin of a page', () => {
      const value = 'https://alice.wildapricot.org/news'
      const params = {
        page: '12345',
        id: '67890',
      }
      const expected = 'https://alice.wildapricot.org/page-12345/BlogPost/67890/RSS'
      const pageFeeds = wildApricot.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params })).toBe(expected)
    })

    it('should build the feed of an events module of a site on a custom domain', () => {
      const value = 'http://example.org/Events'
      const params = {
        page: '12345',
        id: '67890',
      }
      const expected = 'http://example.org/page-12345/EventModule/67890/RSS'
      const pageFeeds = wildApricot.forSite(value)

      expect(pageFeeds?.getFeedUrl('events', { values: params })).toBe(expected)
    })

    it('should build the feed of a page under its id', () => {
      const value = 'https://alice.wildapricot.org/news'
      const params = { page: '12345' }
      const expected = 'https://alice.wildapricot.org/page-12345/RSS'
      const pageFeeds = wildApricot.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page in its feed', () => {
      const value = 'http://example.org/news'
      const params = { page: '12345' }
      const expected = 'http://example.org/page-12345/RSS'
      const pageFeeds = wildApricot.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed of a page under its id alone when its path is known too', () => {
      const value = 'https://alice.wildapricot.org/news'
      const params = {
        page: '12345',
        name: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://alice.wildapricot.org/page-12345/RSS',
        hint: { key: 'wild-apricot:page' },
      }
      const pageFeeds = wildApricot.forSite(value)

      expect(pageFeeds?.getFeedSpellings('page', { values: params })).toEqual(expected)
    })

    it('should return the feed of a page under its path without its id', () => {
      const value = 'https://alice.wildapricot.org/news'
      const params = { name: 'news' }
      const expected: FeedEntry = {
        uri: 'https://alice.wildapricot.org/news/RSS',
        hint: { key: 'wild-apricot:page' },
      }
      const pageFeeds = wildApricot.forSite(value)

      expect(pageFeeds?.getFeedSpellings('page', { values: params })).toEqual(expected)
    })

    it('should build the root spelling alone under a path given as a list of segments', () => {
      const value = 'https://alice.wildapricot.org/events/RSS'
      const params = { path: ['events', 'RSS'] }
      const expected: FeedEntry = {
        uri: 'https://alice.wildapricot.org/RSS',
        hint: { key: 'wild-apricot:page' },
      }
      const pageFeeds = wildApricot.forSite(value)

      expect(pageFeeds?.getFeedSpellings('page', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it("should keep the scheme of an http feed on Wild Apricot's domain", () => {
      const value = 'http://alice.wildapricot.org/page-12345/RSS'
      const expected = 'http://alice.wildapricot.org/page-12345/RSS'

      expect(wildApricot.getMainFeedUrl(value)).toBe(expected)
    })

    it("should keep the scheme of an http feed under a page's path", () => {
      const value = 'http://alice.wildapricot.org/news/RSS'
      const expected = 'http://alice.wildapricot.org/news/RSS'

      expect(wildApricot.getMainFeedUrl(value)).toBe(expected)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(wildApricot.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
