import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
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

describe('isProgrammer', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(isProgrammer, [value, expected], false)
    })

    it('should return undefined for a post page', () => {
      const value = 'http://joe.is-programmer.com/posts/17753.html'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'http://joe.is-programmer.com/'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another format on the blog root', () => {
      const value = 'http://joe.is-programmer.com/?format=atom'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path no row names', () => {
      const value = 'http://joe.is-programmer.com/categories/1.rss'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex domain', () => {
      const value = 'http://is-programmer.com/posts.rss'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a host below a blog subdomain', () => {
      const value = 'http://blog.joe.is-programmer.com/posts.rss'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://joe.example.com/posts.rss'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the post id', () => {
      const value = 'http://joe.is-programmer.com/posts/first-post.rss'

      expect(isProgrammer.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog from its host', () => {
      const value = { host: 'joe.is-programmer.com' }
      const expected = 'http://joe.is-programmer.com/feed'

      expect(isProgrammer.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/feed'
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed over http for an https page', () => {
      const value = 'https://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/feed'
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should write a mixed-case host in lowercase', () => {
      const value = 'http://Joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/feed'
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the comments feed of a post', () => {
      const value = 'http://joe.is-programmer.com/posts/17753.html'
      const params = { postId: '17753' }
      const expected = 'http://joe.is-programmer.com/posts/17753.rss'
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBe(expected)
    })

    it('should return undefined for a word in place of the post id', () => {
      const value = 'http://joe.is-programmer.com/'
      const params = { postId: 'first-post' }
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedUrl('post-comments', { values: params })).toBeUndefined()
    })

    it('should build the comments feed of a blog', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/comments.rss'
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments')).toBe(expected)
    })

    it('should build the messages feed of a blog', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/messages.rss'
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedUrl('messages')).toBe(expected)
    })

    it('should build the site feed of a blog', () => {
      const value = 'http://joe.is-programmer.com/'
      const expected = 'http://joe.is-programmer.com/site.rss'
      const pageFeeds = isProgrammer.forSite(value)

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
      const pageFeeds = isProgrammer.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(isProgrammer, [value, expected], false)
    })

    it('should keep a posts feed already at /feed', () => {
      const value = 'http://erin.is-programmer.com/feed'

      expect(isProgrammer.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a comments feed, which has one spelling', () => {
      const value = 'http://carol.is-programmer.com/comments.rss'

      expect(isProgrammer.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a blog home page', () => {
      const value = 'http://joe.is-programmer.com/'

      expect(isProgrammer.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
