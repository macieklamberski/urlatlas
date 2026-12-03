import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { isProgrammer } from './isProgrammer.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://joe.is-programmer.com/posts/17753.rss', { key: 'is-programmer:post-comments' }],
  ['http://heidi.is-programmer.com/posts/409.rss', { key: 'is-programmer:post-comments' }],
  ['http://Joe.is-programmer.com/posts/17753.rss', { key: 'is-programmer:post-comments' }],
  ['http://erin.is-programmer.com/feed', { key: 'is-programmer:posts' }],
  ['http://carol.is-programmer.com/posts.rss', { key: 'is-programmer:posts' }],
  ['http://grace.is-programmer.com/feed.rss', { key: 'is-programmer:posts' }],
  ['http://frank.is-programmer.com/rss', { key: 'is-programmer:posts' }],
  ['http://dave.is-programmer.com/?format=rss', { key: 'is-programmer:posts' }],
  ['http://carol.is-programmer.com/comments.rss', { key: 'is-programmer:comments' }],
  ['http://carol.is-programmer.com/messages.rss', { key: 'is-programmer:messages' }],
  ['http://carol.is-programmer.com/site.rss', { key: 'is-programmer:site' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://carol.is-programmer.com/posts.rss', 'http://carol.is-programmer.com/feed'],
  ['http://grace.is-programmer.com/feed.rss', 'http://grace.is-programmer.com/feed'],
  ['http://frank.is-programmer.com/rss', 'http://frank.is-programmer.com/feed'],
  ['http://dave.is-programmer.com/?format=rss', 'http://dave.is-programmer.com/feed'],
]

const pageCases: Array<PageCase> = [
  [
    'http://alice.is-programmer.com/',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/categories/1234/posts',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://Alice.is-programmer.com/',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/posts/12345.html',
    'post',
    { blog: 'alice', domain: 'is-programmer.com', postId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/posts/12345',
    'post',
    { blog: 'alice', domain: 'is-programmer.com', postId: '12345', scheme: 'http' },
  ],
  [
    'http://alice.is-programmer.com/posts/latest',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'https://alice.is-programmer.com/',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'https' },
  ],
  [
    'http://dave.is-programmer.com/?format=rss',
    'blog',
    { blog: 'dave', domain: 'is-programmer.com', scheme: 'http' },
  ],
  [
    'http://joe.is-programmer.com/posts/17753.rss',
    'blog',
    { blog: 'joe', domain: 'is-programmer.com', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'http://www.alice.is-programmer.com/',
    'blog',
    { blog: 'alice', domain: 'is-programmer.com', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'http://www.is-programmer.com/',
  'http://is-programmer.com/',
  'http://alice.example.com/',
  'http://example.com/',
  'not-a-url',
]

describe('isProgrammer', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = isProgrammer.feeds.readUrl(value)

      expect(isProgrammer.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a post page', () => {
      const value = 'http://joe.is-programmer.com/posts/17753.html'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'http://joe.is-programmer.com/'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another format on the blog root', () => {
      const value = 'http://joe.is-programmer.com/?format=atom'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path no row names', () => {
      const value = 'http://joe.is-programmer.com/categories/1.rss'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'http://is-programmer.com/posts.rss'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a host below a blog subdomain', () => {
      const value = 'http://blog.joe.is-programmer.com/posts.rss'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://joe.example.com/posts.rss'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the post id', () => {
      const value = 'http://joe.is-programmer.com/posts/first-post.rss'

      expect(isProgrammer.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog from its host', () => {
      const value = { host: 'joe.is-programmer.com' }
      const expected = 'http://joe.is-programmer.com/feed'

      expect(isProgrammer.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a host', () => {
      const value = {}

      expect(isProgrammer.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/feed'
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed over http for an https page', () => {
      const value = 'https://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/feed'
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should write a mixed-case host in lowercase', () => {
      const value = 'http://Joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/feed'
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the comments feed of a post', () => {
      const value = 'http://joe.is-programmer.com/posts/17753.html'
      const params = { postId: '17753' }
      const expected = 'http://joe.is-programmer.com/posts/17753.rss'
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBe(expected)
    })

    it('should return undefined for the post comments feed without a post id', () => {
      const value = 'http://joe.is-programmer.com/'
      const params = {}
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBeUndefined()
    })

    it('should return undefined for a word in place of the post id', () => {
      const value = 'http://joe.is-programmer.com/'
      const params = { postId: 'first-post' }
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBeUndefined()
    })

    it('should build the comments feed of a blog', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/comments.rss'
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should build the messages feed of a blog', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/messages.rss'
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('messages')).toBe(expected)
    })

    it('should build the site feed of a blog', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/site.rss'
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })

    it('should return the posts feed in every spelling the blog serves', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected: FeedSpellings = {
        uri: [
          'http://joe.is-programmer.com/feed',
          'http://joe.is-programmer.com/posts.rss',
          'http://joe.is-programmer.com/feed.rss',
          'http://joe.is-programmer.com/rss',
          'http://joe.is-programmer.com/?format=rss',
        ],
        hint: { key: 'is-programmer:posts' },
      }
      const pageFeeds = isProgrammer.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = isProgrammer.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [isProgrammer])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already at /feed', () => {
      const value = 'http://erin.is-programmer.com/feed'

      expect(getMainFeedUrl(value, [isProgrammer])).toBe(value)
    })

    it('should keep a comments feed, which has one spelling', () => {
      const value = 'http://carol.is-programmer.com/comments.rss'

      expect(getMainFeedUrl(value, [isProgrammer])).toBe(value)
    })

    it('should return undefined for a blog home page', () => {
      const value = 'http://joe.is-programmer.com/'

      expect(getMainFeedUrl(value, [isProgrammer])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = isProgrammer.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(isProgrammer.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'http://alice.is-programmer.com/Posts/12345.html'
      const page = isProgrammer.pages.readUrl(value)

      expect(page?.key).toBe('post')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = isProgrammer.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
