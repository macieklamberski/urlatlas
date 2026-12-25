import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { sapoBlogs } from './sapoBlogs.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bob.blogs.sapo.pt/data/rss', { key: 'sapo-blogs:posts', format: 'rss' }],
  ['https://bob.blogs.sapo.pt/data/atom', { key: 'sapo-blogs:posts', format: 'atom' }],
  ['http://bob.blogs.sapo.pt/data/rss', { key: 'sapo-blogs:posts', format: 'rss' }],
  ['https://bob.blogs.sapo.pt/data/rss?tag=compal', { key: 'sapo-blogs:tag' }],
  ['https://alice.blogs.sapo.pt/data/rss?tag=ant%C3%B3nio+costa', { key: 'sapo-blogs:tag' }],
  ['https://alice.blogs.sapo.pt/data/rss?tag=antónio%20costa', { key: 'sapo-blogs:tag' }],
  ['https://blogs.sapo.pt/commentsrss.bml?blog=carol', { key: 'sapo-blogs:comments' }],
  ['https://blogs.sapo.pt/commentsrss.bml?blog=dave_blog', { key: 'sapo-blogs:comments' }],
  ['http://blogs.sapo.pt/commentsrss.bml?blog=carol', { key: 'sapo-blogs:comments' }],
  [
    'https://blogs.sapo.pt/commentsrss.bml?blog=21ng&ditemid=62534',
    { key: 'sapo-blogs:post-comments' },
  ],
  [
    'https://blogs.sapo.pt/commentsrss.bml?ditemid=62534&blog=21ng',
    { key: 'sapo-blogs:post-comments' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.blogs.sapo.pt/commentsrss.bml?blog=carol', { key: 'sapo-blogs:comments' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://blogs.sapo.pt/commentsrss.bml?blog=carol',
    'http://blogs.sapo.pt/commentsrss.bml?blog=carol',
  ],
  [
    'https://blogs.sapo.pt/commentsrss.bml?ditemid=62534&blog=21ng',
    'https://blogs.sapo.pt/commentsrss.bml?blog=21ng&ditemid=62534',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.alice.blogs.sapo.pt/data/rss', 'http://alice.blogs.sapo.pt/data/rss'],
  [
    'https://www.blogs.sapo.pt/commentsrss.bml?blog=carol',
    'https://blogs.sapo.pt/commentsrss.bml?blog=carol',
  ],
]

const feedMainUrls = [
  'http://bob.blogs.sapo.pt/data/rss',
  'https://bob.blogs.sapo.pt/data/rss?tag=compal',
  'https://alice.blogs.sapo.pt/data/rss?tag=ant%C3%B3nio%20costa',
  'https://blogs.sapo.pt/commentsrss.bml?blog=carol',
  'https://blogs.sapo.pt/commentsrss.bml?blog=21ng&ditemid=62534',
]

const feedLeftAloneUrls = ['http://blogs.sapo.pt/commentsrss.bml', 'https://example.com/data/rss']

describe('sapoBlogs', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(sapoBlogs, [value, expected], false)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://alice.blogs.sapo.pt/tag/blogs'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://bob.blogs.sapo.pt/12345.html'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://bob.blogs.sapo.pt/'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path no row names below data', () => {
      const value = 'https://bob.blogs.sapo.pt/data/rss2'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog query on another apex path', () => {
      const value = 'https://blogs.sapo.pt/?blog=alice'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments feed without a blog', () => {
      const value = 'https://blogs.sapo.pt/commentsrss.bml'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments feed with a post id and no blog', () => {
      const value = 'https://blogs.sapo.pt/commentsrss.bml?ditemid=62534'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the comments path on a blog host', () => {
      const value = 'https://bob.blogs.sapo.pt/commentsrss.bml?blog=carol'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posts path on the apex', () => {
      const value = 'https://blogs.sapo.pt/data/rss'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posts path on the www host', () => {
      const value = 'https://www.blogs.sapo.pt/data/rss'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posts path on a nested subdomain', () => {
      const value = 'https://news.alice.blogs.sapo.pt/data/rss'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(sapoBlogs.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(sapoBlogs, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the blog a page is on', () => {
      const value = 'https://bob.blogs.sapo.pt/12345.html'
      const params = {}
      const expected = 'https://bob.blogs.sapo.pt/data/rss'
      const pageFeeds = sapoBlogs.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'https://bob.blogs.sapo.pt/12345.html'
      const params = {}
      const expected = 'https://bob.blogs.sapo.pt/data/atom'
      const pageFeeds = sapoBlogs.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://bob.blogs.sapo.pt/'
      const params = {}
      const expected = 'http://bob.blogs.sapo.pt/data/rss'
      const pageFeeds = sapoBlogs.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://bob.blogs.sapo.pt/tag/compal'
      const params = { tag: 'compal' }
      const expected = 'https://bob.blogs.sapo.pt/data/rss?tag=compal'
      const pageFeeds = sapoBlogs.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should keep a slash in a tag as written', () => {
      const value = 'https://alice.blogs.sapo.pt/'
      const params = { tag: 'fim de ano 2010/11' }
      const expected = 'https://alice.blogs.sapo.pt/data/rss?tag=fim%20de%20ano%202010/11'
      const pageFeeds = sapoBlogs.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should build the comments feed of a blog', () => {
      const value = { blog: 'carol' }
      const expected = 'https://blogs.sapo.pt/commentsrss.bml?blog=carol'

      expect(sapoBlogs.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the comments feed over http on an http page', () => {
      const value = 'http://bob.blogs.sapo.pt/'
      const params = { blog: 'bob' }
      const expected = 'http://blogs.sapo.pt/commentsrss.bml?blog=bob'
      const pageFeeds = sapoBlogs.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params })).toBe(expected)
    })

    it('should build the comments feed of a post', () => {
      const value = {
        blog: '21ng',
        postId: '62534',
      }
      const expected = 'https://blogs.sapo.pt/commentsrss.bml?blog=21ng&ditemid=62534'

      expect(sapoBlogs.getFeedUrl('post-comments', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the comments feed of a post with its hint', () => {
      const value = {
        blog: '21ng',
        postId: '62534',
      }
      const expected: FeedEntry = {
        uri: 'https://blogs.sapo.pt/commentsrss.bml?blog=21ng&ditemid=62534',
        hint: { key: 'sapo-blogs:post-comments' },
      }

      expect(sapoBlogs.getFeedEntry('post-comments', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(sapoBlogs, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(sapoBlogs, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(sapoBlogs.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(sapoBlogs, [value, expected], true)
      })
    })
  })
})
