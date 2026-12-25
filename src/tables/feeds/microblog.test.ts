import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { microblog } from './microblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.micro.blog/feed.xml', { key: 'microblog:posts', format: 'rss' }],
  ['https://alice.micro.blog/feed.json', { key: 'microblog:posts', format: 'json' }],
  ['https://alice.micro.blog/replies.xml', { key: 'microblog:posts', format: 'rss' }],
  ['http://alice.micro.blog/feed.xml', { key: 'microblog:posts', format: 'rss' }],
  ['https://alice.micro.blog/podcast.xml', { key: 'microblog:podcast', format: 'rss' }],
  ['https://alice.micro.blog/podcast.json', { key: 'microblog:podcast', format: 'json' }],
  [
    'https://alice.micro.blog/categories/public-health/feed.xml',
    { key: 'microblog:category', format: 'rss' },
  ],
  [
    'https://alice.micro.blog/categories/long-covid/feed.json',
    { key: 'microblog:category', format: 'json' },
  ],
  [
    'https://alice.micro.blog/categories/%E6%9C%AC/feed.xml',
    { key: 'microblog:category', format: 'rss' },
  ],
  ['https://carol1.micro.blog/archive/index.json', { key: 'microblog:archive' }],
  ['https://alice.micro.blog/photos/index.json', { key: 'microblog:photos' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.micro.blog/replies.xml', 'https://alice.micro.blog/feed.xml'],
  ['http://alice.micro.blog/replies.xml', 'http://alice.micro.blog/feed.xml'],
]

describe('microblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(microblog, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.micro.blog/'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://alice.micro.blog/categories/books/'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an archive page', () => {
      const value = 'https://alice.micro.blog/archive/'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed path without a category', () => {
      const value = 'https://alice.micro.blog/categories/feed.xml'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a category', () => {
      const value = 'https://alice.micro.blog/categories/books/2024/feed.xml'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a replies feed as JSON', () => {
      const value = 'https://alice.micro.blog/replies.json'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file no row names', () => {
      const value = 'https://alice.micro.blog/feed.atom'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www.micro.blog', () => {
      const value = 'https://www.micro.blog/feed.xml'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.example.micro.blog/feed.xml'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://micro.blog/feed.xml'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a host that only starts with a blog on micro.blog', () => {
      const value = 'https://alice.micro.blog.example.com/feed.xml'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed.xml'

      expect(microblog.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed over https without a scheme', () => {
      const value = { host: 'alice.micro.blog' }
      const expected = 'https://alice.micro.blog/feed.xml'

      expect(microblog.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the RSS posts feed of the blog a post page is on', () => {
      const value = 'https://alice.micro.blog/2024/01/01/some-post'
      const expected = 'https://alice.micro.blog/feed.xml'
      const feedUrl = microblog.forSite(value)?.getFeedUrl('posts', { format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the JSON posts feed of the blog a post page is on', () => {
      const value = 'https://alice.micro.blog/2024/01/01/some-post'
      const expected = 'https://alice.micro.blog/feed.json'
      const feedUrl = microblog.forSite(value)?.getFeedUrl('posts', { format: 'json' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the RSS podcast feed of a blog', () => {
      const value = 'https://alice.micro.blog/'
      const expected = 'https://alice.micro.blog/podcast.xml'
      const feedUrl = microblog.forSite(value)?.getFeedUrl('podcast', { format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the JSON podcast feed of a blog', () => {
      const value = 'https://alice.micro.blog/'
      const expected = 'https://alice.micro.blog/podcast.json'
      const feedUrl = microblog.forSite(value)?.getFeedUrl('podcast', { format: 'json' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the archive feed of a blog', () => {
      const value = 'https://alice.micro.blog/archive/'
      const expected = 'https://alice.micro.blog/archive/index.json'
      const feedUrl = microblog.forSite(value)?.getFeedUrl('archive')

      expect(feedUrl).toBe(expected)
    })

    it('should build the photos feed of a blog', () => {
      const value = 'https://alice.micro.blog/photos/'
      const expected = 'https://alice.micro.blog/photos/index.json'
      const feedUrl = microblog.forSite(value)?.getFeedUrl('photos')

      expect(feedUrl).toBe(expected)
    })

    it('should build the RSS feed of a category', () => {
      const value = 'https://alice.micro.blog/categories/books/'
      const params = { category: 'books' }
      const expected = 'https://alice.micro.blog/categories/books/feed.xml'
      const pageFeeds = microblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the JSON feed of a category', () => {
      const value = 'https://alice.micro.blog/categories/books/'
      const params = { category: 'books' }
      const expected = 'https://alice.micro.blog/categories/books/feed.json'
      const pageFeeds = microblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('category', { values: params, format: 'json' })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://alice.micro.blog/'
      const expected = 'http://alice.micro.blog/feed.xml'
      const feedUrl = microblog.forSite(value)?.getFeedUrl('posts', { format: 'rss' })

      expect(feedUrl).toBe(expected)
    })

    it('should return the JSON posts feed with its format in the hint', () => {
      const value = 'https://alice.micro.blog/'
      const expected: FeedEntry = {
        uri: 'https://alice.micro.blog/feed.json',
        hint: { key: 'microblog:posts', format: 'json' },
      }
      const feed = microblog.forSite(value)?.getFeedEntry('posts', { format: 'json' })

      expect(feed).toEqual(expected)
    })

    it('should return the archive feed with a hint that names no format', () => {
      const value = 'https://alice.micro.blog/'
      const expected: FeedEntry = {
        uri: 'https://alice.micro.blog/archive/index.json',
        hint: { key: 'microblog:archive' },
      }
      const feed = microblog.forSite(value)?.getFeedEntry('archive')

      expect(feed).toEqual(expected)
    })

    it('should return the RSS posts feed under feed.xml and under replies.xml', () => {
      const value = 'https://alice.micro.blog/'
      const expected: FeedSpellings = {
        uri: ['https://alice.micro.blog/feed.xml', 'https://alice.micro.blog/replies.xml'],
        hint: { key: 'microblog:posts', format: 'rss' },
      }
      const feed = microblog.forSite(value)?.getFeedSpellings('posts', { format: 'rss' })

      expect(feed).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(microblog, [value, expected], false)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.micro.blog/feed.xml'

      expect(microblog.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a JSON posts feed, which is no alias of the RSS feed', () => {
      const value = 'https://alice.micro.blog/feed.json'

      expect(microblog.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.micro.blog/'

      expect(microblog.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a replies feed on another host', () => {
      const value = 'https://example.com/replies.xml'

      expect(microblog.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
