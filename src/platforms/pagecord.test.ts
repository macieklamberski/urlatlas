import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { pagecord } from './pagecord.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.pagecord.com/feed.xml', { key: 'pagecord:blog' }],
  ['http://alice.pagecord.com/feed.xml', { key: 'pagecord:blog' }],
  ['https://alice.pagecord.com/feed', { key: 'pagecord:blog' }],
  ['https://alice.pagecord.com/feed.rss', { key: 'pagecord:blog' }],
  ['https://alice.pagecord.com/feed.xml?tag=photography', { key: 'pagecord:tag' }],
  ['http://alice.pagecord.com/feed.xml?tag=photography', { key: 'pagecord:tag' }],
  [
    'https://alice.pagecord.com/feed.xml?tag=photography&without_tag=personal',
    { key: 'pagecord:tag' },
  ],
  ['https://alice.pagecord.com/feed?tag=photography', { key: 'pagecord:tag' }],
  ['https://alice.pagecord.com/feed.rss?tag=photography', { key: 'pagecord:tag' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.pagecord.com/feed', 'https://alice.pagecord.com/feed.xml'],
  ['https://alice.pagecord.com/feed.rss', 'https://alice.pagecord.com/feed.xml'],
  ['http://alice.pagecord.com/feed', 'http://alice.pagecord.com/feed.xml'],
  [
    'https://alice.pagecord.com/feed?tag=photography',
    'https://alice.pagecord.com/feed.xml?tag=photography',
  ],
  [
    'https://alice.pagecord.com/feed.rss?tag=photography',
    'https://alice.pagecord.com/feed.xml?tag=photography',
  ],
  [
    'https://alice.pagecord.com/feed?tag=photography&without_tag=personal',
    'https://alice.pagecord.com/feed.xml?tag=photography&without_tag=personal',
  ],
]

const feedUnchangedValues: Array<string> = ['https://example.com/feed']

const pageCases: Array<PageCase> = [
  ['https://example.pagecord.com/', 'blog', { host: 'example.pagecord.com', scheme: 'https' }],
  [
    'https://example.pagecord.com/?tag=photography',
    'tag',
    { host: 'example.pagecord.com', tag: 'photography', scheme: 'https' },
  ],
  ['https://alice.pagecord.com', 'blog', { host: 'alice.pagecord.com', scheme: 'https' }],
  [
    'https://alice.pagecord.com/some-post-slug',
    'blog',
    { host: 'alice.pagecord.com', scheme: 'https' },
  ],
  [
    'https://alice.pagecord.com/?tag=photography',
    'tag',
    { host: 'alice.pagecord.com', tag: 'photography', scheme: 'https' },
  ],
  [
    'http://alice.pagecord.com/some-post-slug',
    'blog',
    { host: 'alice.pagecord.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.pagecord.com/',
  'https://blog.example.pagecord.com/',
  'https://example.com/',
  'https://blog.example.pagecord.com',
  'https://pagecord.com',
  'https://www.pagecord.com',
  'https://example.com',
  'not-a-url',
]

const feedMainUrls = [
  'https://alice.pagecord.com/feed.xml',
  'http://alice.pagecord.com/feed.xml',
  'https://alice.pagecord.com/feed.xml?tag=photography',
]

describe('pagecord', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = pagecord.feeds.readUrl(value)

      expect(pagecord.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog post', () => {
      const value = 'https://alice.pagecord.com/some-post-slug'

      expect(pagecord.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file extension that names no feed', () => {
      const value = 'https://alice.pagecord.com/feed.atom'

      expect(pagecord.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://pagecord.com/feed.xml'

      expect(pagecord.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.pagecord.com/feed.xml'

      expect(pagecord.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.example.pagecord.com/feed.xml'

      expect(pagecord.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed.xml'

      expect(pagecord.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should return undefined for the blog feed without a page', () => {
      expect(pagecord.feeds.getFeedUrl('blog')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the feed of the blog a post is on', () => {
      const value = 'https://alice.pagecord.com/some-post-slug'
      const expected = 'https://alice.pagecord.com/feed.xml'
      const feedUrl = pagecord.feeds.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://alice.pagecord.com/'
      const expected = 'http://alice.pagecord.com/feed.xml'
      const feedUrl = pagecord.feeds.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://alice.pagecord.com/?tag=photography'
      const params = { tag: 'photography' }
      const expected = 'https://alice.pagecord.com/feed.xml?tag=photography'
      const feedUrl = pagecord.feeds.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should encode a tag with spaces and an ampersand', () => {
      const value = 'https://alice.pagecord.com/'
      const params = { tag: 'street photo & art' }
      const expected = 'https://alice.pagecord.com/feed.xml?tag=street%20photo%20%26%20art'
      const feedUrl = pagecord.feeds.forSite(value)?.getFeedUrl('tag', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.pagecord.com/'
      const feedUrl = pagecord.feeds.forSite(value)?.getFeedUrl('tag')

      expect(feedUrl).toBeUndefined()
    })

    it('should return the blog feed under its three spellings', () => {
      const value = 'https://alice.pagecord.com/'
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pagecord.com/feed.xml',
          'https://alice.pagecord.com/feed',
          'https://alice.pagecord.com/feed.rss',
        ],
        hint: { key: 'pagecord:blog' },
      }
      const feed = pagecord.feeds.forSite(value)?.getFeedSpellings('blog')

      expect(feed).toEqual(expected)
    })

    it('should return the tag feed under its three spellings', () => {
      const value = 'https://alice.pagecord.com/'
      const params = { tag: 'photography' }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pagecord.com/feed.xml?tag=photography',
          'https://alice.pagecord.com/feed?tag=photography',
          'https://alice.pagecord.com/feed.rss?tag=photography',
        ],
        hint: { key: 'pagecord:tag' },
      }
      const feed = pagecord.feeds.forSite(value)?.getFeedSpellings('tag', { values: params })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = pagecord.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pagecord])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = pagecord.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pagecord])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [pagecord])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = pagecord.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(pagecord.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.pagecord.com/?Tag=photography'
      const page = pagecord.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
