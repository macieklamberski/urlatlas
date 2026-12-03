import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { csdn } from './csdn.js'

const feedClaimUrls = [
  'https://rss.csdn.net/alice_dev/rss/map',
  'https://rss.csdn.net/bob_0918/rss/map',
  'https://blog.csdn.net/alice_dev/rss/map',
  'https://blog.csdn.net/alice_dev/rss/list',
  'http://rss.csdn.net/alice_dev/rss/map',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://blog.csdn.net/alice_dev/rss/map', 'https://rss.csdn.net/alice_dev/rss/map'],
  ['https://blog.csdn.net/alice_dev/rss/list', 'https://rss.csdn.net/alice_dev/rss/map'],
  ['http://blog.csdn.net/alice_dev/rss/list', 'https://rss.csdn.net/alice_dev/rss/map'],
  ['http://rss.csdn.net/alice_dev/rss/map', 'https://rss.csdn.net/alice_dev/rss/map'],
]

const pageCases: Array<PageCase> = [
  ['https://blog.csdn.net/someuser/article/details/1', 'blog', { username: 'someuser' }],
  ['https://blog.csdn.net/csdnnews', 'blog', { username: 'csdnnews' }],
  ['http://blog.csdn.net/csdnnews', 'blog', { username: 'csdnnews' }],
  ['https://blog.csdn.net/csdnnews/article/details/12345', 'blog', { username: 'csdnnews' }],
]

const refusedPageValues: Array<string> = [
  'https://blog.csdn.net/',
  'https://example.com/someuser',
  'https://www.csdn.net/',
  'https://example.com',
  'https://example.com/',
  'not-a-url',
]

describe('csdn', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimUrls)('should return the blog hint for %s', (value) => {
      const exactRead = csdn.feeds.readUrl(value)

      const expected: FeedHint = { key: 'csdn:blog' }

      expect(csdn.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an article page', () => {
      const value = 'https://blog.csdn.net/alice_dev/article/details/12345'

      expect(csdn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page of a blog', () => {
      const value = 'https://blog.csdn.net/alice_dev'

      expect(csdn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a list path on rss.csdn.net', () => {
      const value = 'https://rss.csdn.net/alice_dev/rss/list'

      expect(csdn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path that names no blog', () => {
      const value = 'https://rss.csdn.net/rss/map'

      expect(csdn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on www.csdn.net', () => {
      const value = 'https://www.csdn.net/alice_dev/rss/map'

      expect(csdn.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice_dev/rss/map'

      expect(csdn.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed on rss.csdn.net', () => {
      const value = { username: 'alice_dev' }
      const expected = 'https://rss.csdn.net/alice_dev/rss/map'

      expect(csdn.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined without a username', () => {
      const value = {}

      expect(csdn.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed with its hint', () => {
      const value = { username: 'alice_dev' }
      const expected: FeedEntry = {
        uri: 'https://rss.csdn.net/alice_dev/rss/map',
        hint: { key: 'csdn:blog' },
      }

      expect(csdn.feeds.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the feed on rss.csdn.net and its two spellings on blog.csdn.net', () => {
      const value = { username: 'alice_dev' }
      const expected: FeedSpellings = {
        uri: [
          'https://rss.csdn.net/alice_dev/rss/map',
          'https://blog.csdn.net/alice_dev/rss/map',
          'https://blog.csdn.net/alice_dev/rss/list',
        ],
        hint: { key: 'csdn:blog' },
      }

      expect(csdn.feeds.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = csdn.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [csdn])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed already on rss.csdn.net over https', () => {
      const value = 'https://rss.csdn.net/alice_dev/rss/map'

      expect(getMainFeedUrl(value, [csdn])).toBe(value)
    })

    it('should return undefined for a list path on rss.csdn.net', () => {
      const value = 'https://rss.csdn.net/alice_dev/rss/list'

      expect(getMainFeedUrl(value, [csdn])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = csdn.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(csdn.pages.readUrl(value)).toBeUndefined()
    })
  })
})
