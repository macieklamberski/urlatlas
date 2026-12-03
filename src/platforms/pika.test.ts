import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { pika } from './pika.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.pika.page/posts_feed', { key: 'pika:posts', format: 'atom' }],
  ['http://alice.pika.page/posts_feed', { key: 'pika:posts', format: 'atom' }],
  ['https://alice.pika.page/posts_feed.atom', { key: 'pika:posts', format: 'atom' }],
  ['https://alice.pika.page/feed', { key: 'pika:posts', format: 'atom' }],
  ['https://alice.pika.page/posts_feed.rss', { key: 'pika:posts', format: 'rss' }],
  ['https://alice.pika.page/tag/tech/feed', { key: 'pika:tag', format: 'atom' }],
  ['https://alice.pika.page/tag/tech/feed.atom', { key: 'pika:tag', format: 'atom' }],
  ['https://alice.pika.page/tag/tech/feed.rss', { key: 'pika:tag', format: 'rss' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.pika.page/tag/tech/feed/', { key: 'pika:tag', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.pika.page/posts_feed.atom', 'https://alice.pika.page/posts_feed'],
  ['https://alice.pika.page/feed', 'https://alice.pika.page/posts_feed'],
  ['http://alice.pika.page/feed', 'http://alice.pika.page/posts_feed'],
  ['https://alice.pika.page/tag/tech/feed.atom', 'https://alice.pika.page/tag/tech/feed'],
  ['http://alice.pika.page/tag/tech/feed.atom', 'http://alice.pika.page/tag/tech/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.pika.page/tag/tech/feed/', 'https://alice.pika.page/tag/tech/feed'],
]

const feedMainUrls = [
  'https://alice.pika.page/posts_feed',
  'http://alice.pika.page/posts_feed',
  'https://alice.pika.page/posts_feed.rss',
  'https://alice.pika.page/tag/tech/feed',
  'https://alice.pika.page/tag/tech/feed.rss',
]

const feedLeftAloneUrls = ['https://alice.pika.page/tag/tech', 'https://example.com/posts_feed']

const pageCases: Array<PageCase> = [
  [
    'https://example.pika.page/tag/books',
    'tag',
    { host: 'example.pika.page', tag: 'books', scheme: 'https' },
  ],
  ['https://example.pika.page/posts/hello', 'blog', { host: 'example.pika.page', scheme: 'https' }],
  ['https://bob.pika.page', 'blog', { host: 'bob.pika.page', scheme: 'https' }],
  [
    'https://alice.pika.page/tag/tech',
    'tag',
    { host: 'alice.pika.page', tag: 'tech', scheme: 'https' },
  ],
  ['https://bob.pika.page/some-article-slug', 'blog', { host: 'bob.pika.page', scheme: 'https' }],
  [
    'http://alice.pika.page/tag/tech',
    'tag',
    { host: 'alice.pika.page', tag: 'tech', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.pika.page/Tag/tech',
    'tag',
    { host: 'alice.pika.page', tag: 'tech', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/tag/books',
  'https://blog.example.pika.page',
  'https://pika.page',
  'https://www.pika.page',
  'https://example.com',
  'https://example.com/',
  'not-a-url',
]

describe('pika', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = pika.feeds.readUrl(value)

      expect(pika.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://alice.pika.page/tag/tech'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog post', () => {
      const value = 'https://alice.pika.page/posts/hello'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog home', () => {
      const value = 'https://alice.pika.page/'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the /feed path with an RSS extension', () => {
      const value = 'https://alice.pika.page/feed.rss'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://pika.page/posts_feed'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.pika.page/posts_feed'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://blog.alice.pika.page/posts_feed'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/posts_feed'

      expect(pika.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(pika.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom posts feed of the blog a post page is on', () => {
      const value = 'https://alice.pika.page/posts/hello'
      const params = {}
      const expected = 'https://alice.pika.page/posts_feed'
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS posts feed of a blog', () => {
      const value = 'https://alice.pika.page/'
      const params = {}
      const expected = 'https://alice.pika.page/posts_feed.rss'
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = 'https://alice.pika.page/tag/tech'
      const params = { tag: 'tech' }
      const expected = 'https://alice.pika.page/tag/tech/feed'
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tag', () => {
      const value = 'https://alice.pika.page/tag/tech'
      const params = { tag: 'tech' }
      const expected = 'https://alice.pika.page/tag/tech/feed.rss'
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = 'https://alice.pika.page/'
      const params = { tag: 'web dev' }
      const expected = 'https://alice.pika.page/tag/web%20dev/feed'
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.pika.page/'
      const params = {}
      const expected = 'http://alice.pika.page/posts_feed'
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.pika.page/'
      const params = {}
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(pika.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a tag with its hint', () => {
      const value = 'https://alice.pika.page/tag/tech'
      const params = { tag: 'tech' }
      const expected: FeedEntry = {
        uri: 'https://alice.pika.page/tag/tech/feed.rss',
        hint: { key: 'pika:tag', format: 'rss' },
      }
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('tag', { values: params, format: 'rss' })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the Atom posts feed under its three paths', () => {
      const value = 'https://alice.pika.page/'
      const params = {}
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pika.page/posts_feed',
          'https://alice.pika.page/posts_feed.atom',
          'https://alice.pika.page/feed',
        ],
        hint: { key: 'pika:posts', format: 'atom' },
      }
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the Atom tag feed with and without its extension', () => {
      const value = 'https://alice.pika.page/'
      const params = { tag: 'tech' }
      const expected: FeedSpellings = {
        uri: [
          'https://alice.pika.page/tag/tech/feed',
          'https://alice.pika.page/tag/tech/feed.atom',
        ],
        hint: { key: 'pika:tag', format: 'atom' },
      }
      const pageFeeds = pika.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('tag', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = pika.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pika])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = pika.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [pika])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [pika])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [pika])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = pika.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(pika.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.pika.page/Tag/books'
      const page = pika.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = pika.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
