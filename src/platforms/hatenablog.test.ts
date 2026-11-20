import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { hatenablog } from './hatenablog.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://alice.hatenablog.com/rss', { key: 'hatenablog:posts', format: 'rss' }],
  ['http://alice.hatenablog.com/rss', { key: 'hatenablog:posts', format: 'rss' }],
  ['https://alice.hatenablog.com/rss/', { key: 'hatenablog:posts', format: 'rss' }],
  ['https://alice.hatenablog.com/feed', { key: 'hatenablog:posts', format: 'atom' }],
  ['https://alice.hateblo.jp/feed', { key: 'hatenablog:posts', format: 'atom' }],
  ['https://alice.hatenadiary.com/rss', { key: 'hatenablog:posts', format: 'rss' }],
  ['https://alice.hatenadiary.org/feed', { key: 'hatenablog:posts', format: 'atom' }],
  [
    'https://alice.hatenablog.com/rss/category/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B',
    { key: 'hatenablog:category', format: 'rss' },
  ],
  [
    'https://bob.hatenablog.com/feed/category/%E3%81%8A%E7%B1%B3',
    { key: 'hatenablog:category', format: 'atom' },
  ],
  [
    'https://carol.hatenablog.jp/rss/category/Newtonsoft.Json',
    { key: 'hatenablog:category', format: 'rss' },
  ],
  ['https://dave.hatenablog.com/rss/author/dave', { key: 'hatenablog:author', format: 'rss' }],
  [
    'https://erin.hatenablog.com/feed/author/erin-editors',
    { key: 'hatenablog:author', format: 'atom' },
  ],
  [
    'https://frank-notes.hatenadiary.jp/rss/author/frank',
    { key: 'hatenablog:author', format: 'rss' },
  ],
]

const leftAloneUrls = [
  'https://alice.hatenablog.com/rss',
  'http://alice.hatenablog.com/rss',
  'https://alice.hatenablog.com/rss/',
  'https://alice.hatenablog.com/feed',
  'https://alice.hateblo.jp/feed',
  'https://bob.hatenablog.com/feed/category/%E3%81%8A%E7%B1%B3',
  'https://dave.hatenablog.com/rss/author/dave',
  'https://grace.hatenablog.com/entry/category/css/collapse-list',
  'https://example.com/rss',
]

describe('hatenablog', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(hatenablog.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a category page', () => {
      const value =
        'https://alice.hatenablog.com/archive/category/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an entry whose slug starts with category', () => {
      const value = 'https://grace.hatenablog.com/entry/category/css/collapse-list'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.hatenablog.com/'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed two segments deep', () => {
      const value = 'https://alice.hatenablog.com/rss/category/tech/rails'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed section no row lists', () => {
      const value = 'https://alice.hatenablog.com/rss/tag/tech'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.hatenablog.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://hatenablog.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.hatenablog.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a Hatena domain the table does not list', () => {
      const value = 'https://alice.hatena.ne.jp/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(hatenablog.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the blog an entry page is on', () => {
      const value = 'https://alice.hatenablog.com/entry/2024/01/01/hello'
      const params = {}
      const expected = 'https://alice.hatenablog.com/rss'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should build the Atom posts feed of a blog', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = {}
      const expected = 'https://alice.hatenablog.com/feed'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })

    it('should encode a non-ASCII category in the RSS category feed', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { category: 'お米' }
      const expected = 'https://alice.hatenablog.com/rss/category/%E3%81%8A%E7%B1%B3'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params, 'rss')).toBe(expected)
    })

    it('should keep a percent-encoded category encoded once', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { category: '%E3%81%8A%E7%B1%B3' }
      const expected = 'https://alice.hatenablog.com/rss/category/%E3%81%8A%E7%B1%B3'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params, 'rss')).toBe(expected)
    })

    it('should keep a dot in the category of the Atom category feed', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { category: 'Newtonsoft.Json' }
      const expected = 'https://alice.hatenablog.com/feed/category/Newtonsoft.Json'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of an author', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { author: 'dave' }
      const expected = 'https://alice.hatenablog.com/rss/author/dave'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('author', params, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of an author', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { author: 'erin-editors' }
      const expected = 'https://alice.hatenablog.com/feed/author/erin-editors'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('author', params, 'atom')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.hatenablog.com/'
      const params = {}
      const expected = 'http://alice.hatenablog.com/rss'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should build on the hateblo.jp domain of a blog', () => {
      const value = 'https://alice.hateblo.jp/'
      const params = {}
      const expected = 'https://alice.hateblo.jp/feed'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
    })

    it('should build on the hatenadiary.org domain of a blog', () => {
      const value = 'https://alice.hatenadiary.org/'
      const params = {}
      const expected = 'https://alice.hatenadiary.org/rss'
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'rss')).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = {}
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params, 'rss')).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(hatenablog.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of an author with its hint', () => {
      const value = 'https://alice.hatenablog.com/'
      const params = { author: 'dave' }
      const expected: FeedEntry = {
        uri: 'https://alice.hatenablog.com/rss/author/dave',
        hint: { key: 'hatenablog:author', format: 'rss' },
      }
      const pageFeeds = hatenablog.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('author', params, 'rss')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(leftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [hatenablog])).toBeUndefined()
    })
  })
})
