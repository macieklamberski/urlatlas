import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { nodebb } from './nodebb.js'

const feedValues: Array<string> = [
  'https://example.com/recent.rss',
  'https://example.com/popular.rss',
  'https://example.com/topic/42.rss',
  'https://example.com/forum/category/7.rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://forum.example/category/3/topic/42',
    'topic',
    { categoryId: '3', topicId: '42', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/topic/42/some-title',
    'topic',
    { topicId: '42', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/category/3/general',
    'category',
    { categoryId: '3', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/topic/1',
    'topic',
    { topicId: '1', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/topic/180abc/who-is-using-nodebb',
    'forum',
    { scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/category/1',
    'category',
    { categoryId: '1', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/category/2abc/general-discussion',
    'forum',
    { scheme: 'https', host: 'forum.example' },
  ],
  ['https://forum.example/recent', 'forum', { scheme: 'https', host: 'forum.example' }],
  [
    'https://forum.example/forum/topic/42/x',
    'topic',
    { topicId: '42', scheme: 'https', host: 'forum.example', base: ['forum'] },
  ],
  ['https://forum.example/', 'forum', { scheme: 'https', host: 'forum.example' }],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('nodebb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(nodebb.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
      }
      const expected = 'https://example.com/topic/42.rss'

      expect(nodebb.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        categoryId: '7',
      }
      const expected = 'https://example.com/category/7.rss'

      expect(nodebb.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the recent feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/recent.rss'

      expect(nodebb.feeds.getFeedUrl('recent', { values: value })).toBe(expected)
    })

    it('should build the popular feed', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/popular.rss'

      expect(nodebb.feeds.getFeedUrl('popular', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        topicId: '42',
      }
      const expected = 'https://example.com/forum/topic/42.rss'

      expect(nodebb.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/popular.rss'

      expect(nodebb.feeds.getFeedUrl('popular', { values: value })).toBe(expected)
    })

    it('should return undefined for the recent feed without a host', () => {
      const value = {}

      expect(nodebb.feeds.getFeedUrl('recent', { values: value })).toBeUndefined()
    })

    it('should return undefined for the topic feed without a topic id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(nodebb.feeds.getFeedUrl('topic', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a topic with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/topic/42.rss',
        hint: { key: 'nodebb:topic' },
      }

      expect(nodebb.feeds.getFeedEntry('topic', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the recent feed at the origin of a topic page', () => {
      const value = 'https://example.com/topic/42/welcome'
      const expected = 'https://example.com/recent.rss'
      const pageFeeds = nodebb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent')).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/category/7/news'
      const params = { categoryId: '7' }
      const expected = 'http://example.org/category/7.rss'
      const pageFeeds = nodebb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a recent feed over http', () => {
      const value = 'http://example.com/recent.rss'

      expect(getMainFeedUrl(value, [nodebb])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = nodebb.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(nodebb.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://forum.example/Category/3/topic/42'
      const options = { isAnyHost: true }
      const page = nodebb.pages.readUrl(value, options)

      expect(page?.key).toBe('topic')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
