import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bloggang } from './bloggang.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bloggang.com/rss', { key: 'bloggang:posts' }],
  ['http://alice.bloggang.com/rss', { key: 'bloggang:posts' }],
  ['https://alice_example.bloggang.com/rss', { key: 'bloggang:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.bloggang.com/rss/', { key: 'bloggang:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.bloggang.com/rss/', 'https://alice.bloggang.com/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://www.bloggang.com/mainblog.php?id=alice', 'blog', { username: 'alice' }],
  [
    'https://www.bloggang.com/viewblog.php?id=alice&date=25-11-2007&group=1&gblog=3',
    'post',
    { username: 'alice' },
  ],
  ['https://www.bloggang.com/viewdiary.php?id=alice&group=1', 'diary', { username: 'alice' }],
  ['https://www.bloggang.com/mainblog.php?id=bob', 'blog', { username: 'bob' }],
  ['http://www.bloggang.com/mainblog.php?id=alice', 'blog', { username: 'alice' }],
  [
    'https://alice.bloggang.com/',
    'blog',
    { username: 'alice', domain: 'bloggang.com', scheme: 'https' },
  ],
  [
    'https://carol_home.bloggang.com/',
    'blog',
    { username: 'carol_home', domain: 'bloggang.com', scheme: 'https' },
  ],
  [
    'https://bob.bloggang.com/',
    'blog',
    { username: 'bob', domain: 'bloggang.com', scheme: 'https' },
  ],
  [
    'http://alice.bloggang.com/x',
    'blog',
    { username: 'alice', domain: 'bloggang.com', scheme: 'http' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://bloggang.com/mainblog.php?id=alice', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://www.bloggang.com/',
  'https://a.alice.bloggang.com/',
  'https://m.bloggang.com/mainblog.php?id=someone',
  'https://www.bloggang.com/follow.php?id=alice',
  'https://www.bloggang.com/admin/mainblog.php?id=alice',
  'https://www.bloggang.com/mainblog.php',
  'https://www.bloggang.com/mainblog.php?id=alice.example.com/x',
  'https://example.com/mainblog.php?id=alice',
  'https://example.com/',
  'not-a-url',
  'https://m.bloggang.com/',
  'https://bloggang.com/',
]

describe('bloggang', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bloggang.feeds.readUrl(value)

      expect(bloggang.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.bloggang.com/'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another path on a blog host', () => {
      const value = 'https://alice.bloggang.com/feed'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on www', () => {
      const value = 'https://www.bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on the apex', () => {
      const value = 'https://bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path on the mobile host', () => {
      const value = 'https://m.bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.alice.bloggang.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(bloggang.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(bloggang.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = 'https://alice.bloggang.com/'
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.bloggang.com/'
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed on the blog host given for a page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'
      const params = { host: 'alice.bloggang.com' }
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the posts feed from the blog name for a page on www', () => {
      const value = 'https://www.bloggang.com/mainblog.php?id=alice'
      const params = { username: 'alice' }
      const expected = 'https://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page on www with the blog name', () => {
      const value = 'http://www.bloggang.com/viewblog.php?id=alice'
      const params = { username: 'alice' }
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http page on www', () => {
      const value = 'http://www.bloggang.com/mainblog.php?id=alice'
      const params = { host: 'alice.bloggang.com' }
      const expected = 'http://alice.bloggang.com/rss'
      const pageFeeds = bloggang.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should return undefined without the page of a blog', () => {
      const value = 'posts'

      expect(bloggang.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://alice.bloggang.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.bloggang.com/rss',
        hint: { key: 'bloggang:posts' },
      }
      const pageFeeds = bloggang.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = bloggang.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [bloggang])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed over https', () => {
      const value = 'https://alice.bloggang.com/rss'

      expect(getMainFeedUrl(value, [bloggang])).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.bloggang.com/rss'

      expect(getMainFeedUrl(value, [bloggang])).toBe(value)
    })

    it('should return undefined for the rss path on www', () => {
      const value = 'http://www.bloggang.com/rss'

      expect(getMainFeedUrl(value, [bloggang])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [bloggang])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bloggang.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bloggang.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.bloggang.com/Mainblog.php?id=alice'
      const page = bloggang.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = bloggang.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
