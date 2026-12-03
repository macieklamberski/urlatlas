import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
    'https://blogs.sapo.pt/commentsrss.bml?blog=carol',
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
  'https://bob.blogs.sapo.pt/data/rss',
  'http://bob.blogs.sapo.pt/data/rss',
  'https://bob.blogs.sapo.pt/data/atom',
  'https://bob.blogs.sapo.pt/data/rss?tag=compal',
  'https://alice.blogs.sapo.pt/data/rss?tag=ant%C3%B3nio%20costa',
  'https://blogs.sapo.pt/commentsrss.bml?blog=carol',
  'https://blogs.sapo.pt/commentsrss.bml?blog=21ng&ditemid=62534',
]

const feedLeftAloneUrls = ['http://blogs.sapo.pt/commentsrss.bml', 'https://example.com/data/rss']

const pageCases: Array<PageCase> = [
  [
    'https://alice.blogs.sapo.pt/',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/2024/05/',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/a-new-address-1234567',
    'post',
    {
      blog: 'alice',
      domain: 'blogs.sapo.pt',
      slug: 'a-new-address',
      postId: '1234567',
      scheme: 'https',
    },
  ],
  [
    'https://alice.blogs.sapo.pt/12345.html',
    'post',
    { blog: 'alice', domain: 'blogs.sapo.pt', postId: '12345', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/?skip=20&tag=ant%C3%B3nio+costa',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'antónio costa', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/?skip=20&tag=',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/a-new-address-123',
    'post',
    {
      blog: 'alice',
      domain: 'blogs.sapo.pt',
      slug: 'a-new-address',
      postId: '123',
      scheme: 'https',
    },
  ],
  [
    'http://alice.blogs.sapo.pt/',
    'blog',
    { blog: 'alice', domain: 'blogs.sapo.pt', scheme: 'http' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/blogs/',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'blogs', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/fim+de+ano+2010/11/',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'fim de ano 2010/11', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://alice.blogs.sapo.pt/tag/blogs',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'blogs', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/ant%C3%B3nio+costa',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'antónio costa', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/fim+de+ano+2010/11',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'fim de ano 2010/11', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/TAG/blogs',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: 'blogs', scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/tag/don%27t+kill+%28me%29%21',
    'tag',
    { blog: 'alice', domain: 'blogs.sapo.pt', tag: "don't kill (me)!", scheme: 'https' },
  ],
  [
    'https://alice.blogs.sapo.pt/a-new-address-1234567/',
    'post',
    {
      blog: 'alice',
      domain: 'blogs.sapo.pt',
      slug: 'a-new-address',
      postId: '1234567',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.blogs.sapo.pt/',
  'https://www.blogs.sapo.pt/',
  'https://blogs.sapo.pt/',
  'https://alice.sapo.pt/',
  'https://example.com/',
  'not-a-url',
]

describe('sapoBlogs', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = sapoBlogs.feeds.readUrl(value)

      expect(sapoBlogs.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://alice.blogs.sapo.pt/tag/blogs'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://bob.blogs.sapo.pt/12345.html'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home page', () => {
      const value = 'https://bob.blogs.sapo.pt/'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path no row names below data', () => {
      const value = 'https://bob.blogs.sapo.pt/data/rss2'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog query on another apex path', () => {
      const value = 'https://blogs.sapo.pt/?blog=alice'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments feed without a blog', () => {
      const value = 'https://blogs.sapo.pt/commentsrss.bml'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments feed with a post id and no blog', () => {
      const value = 'https://blogs.sapo.pt/commentsrss.bml?ditemid=62534'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the comments path on a blog host', () => {
      const value = 'https://bob.blogs.sapo.pt/commentsrss.bml?blog=carol'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posts path on the apex', () => {
      const value = 'https://blogs.sapo.pt/data/rss'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posts path on the www host', () => {
      const value = 'https://www.blogs.sapo.pt/data/rss'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the posts path on a nested subdomain', () => {
      const value = 'https://news.alice.blogs.sapo.pt/data/rss'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/data/rss'

      expect(sapoBlogs.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(sapoBlogs.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of the blog a page is on', () => {
      const value = 'https://bob.blogs.sapo.pt/12345.html'
      const params = {}
      const expected = 'https://bob.blogs.sapo.pt/data/rss'
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of the blog a page is on', () => {
      const value = 'https://bob.blogs.sapo.pt/12345.html'
      const params = {}
      const expected = 'https://bob.blogs.sapo.pt/data/atom'
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http page', () => {
      const value = 'http://bob.blogs.sapo.pt/'
      const params = {}
      const expected = 'http://bob.blogs.sapo.pt/data/rss'
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = {}

      expect(sapoBlogs.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the feed of a tag', () => {
      const value = 'https://bob.blogs.sapo.pt/tag/compal'
      const params = { tag: 'compal' }
      const expected = 'https://bob.blogs.sapo.pt/data/rss?tag=compal'
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode a space and a non-ASCII letter in a tag', () => {
      const value = 'https://alice.blogs.sapo.pt/'
      const params = { tag: 'antónio costa' }
      const expected = 'https://alice.blogs.sapo.pt/data/rss?tag=ant%C3%B3nio%20costa'
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should encode an ampersand in a tag', () => {
      const value = 'https://alice.blogs.sapo.pt/'
      const params = { tag: 'a&b' }
      const expected = 'https://alice.blogs.sapo.pt/data/rss?tag=a%26b'
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://alice.blogs.sapo.pt/'
      const params = {}
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBeUndefined()
    })

    it('should build the comments feed of a blog', () => {
      const value = { blog: 'carol' }
      const expected = 'https://blogs.sapo.pt/commentsrss.bml?blog=carol'

      expect(sapoBlogs.feeds.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the comments feed over https on an http page', () => {
      const value = 'http://bob.blogs.sapo.pt/'
      const params = { blog: 'bob' }
      const expected = 'https://blogs.sapo.pt/commentsrss.bml?blog=bob'
      const pageFeeds = sapoBlogs.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params })).toBe(expected)
    })

    it('should return undefined for the comments feed without a blog', () => {
      const value = {}

      expect(sapoBlogs.feeds.getFeedUrl('comments', { values: value })).toBeUndefined()
    })

    it('should build the comments feed of a post', () => {
      const value = {
        blog: '21ng',
        postId: '62534',
      }
      const expected = 'https://blogs.sapo.pt/commentsrss.bml?blog=21ng&ditemid=62534'

      expect(sapoBlogs.feeds.getFeedUrl('post-comments', { values: value })).toBe(expected)
    })

    it('should return undefined for the post comments feed without a post id', () => {
      const value = { blog: '21ng' }

      expect(sapoBlogs.feeds.getFeedUrl('post-comments', { values: value })).toBeUndefined()
    })

    it('should return undefined for the post comments feed without a blog', () => {
      const value = { postId: '62534' }

      expect(sapoBlogs.feeds.getFeedUrl('post-comments', { values: value })).toBeUndefined()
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

      expect(sapoBlogs.feeds.getFeedEntry('post-comments', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = sapoBlogs.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sapoBlogs])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = sapoBlogs.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [sapoBlogs])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sapoBlogs])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [sapoBlogs])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://alice.blogs.sapo.pt/TAG/blogs'
      const page = sapoBlogs.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = sapoBlogs.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(sapoBlogs.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = sapoBlogs.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
