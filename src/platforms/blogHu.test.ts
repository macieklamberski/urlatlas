import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { blogHu } from './blogHu.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.blog.hu/rss2', { key: 'blog-hu:posts', format: 'rss' }],
  ['https://example.blog.hu/rss', { key: 'blog-hu:posts', format: 'rss' }],
  ['https://example.blog.hu/xml/rss2', { key: 'blog-hu:posts', format: 'rss' }],
  ['http://alice.blog.hu/rss2', { key: 'blog-hu:posts', format: 'rss' }],
  ['https://example.blog.hu/atom', { key: 'blog-hu:posts', format: 'atom' }],
  ['https://example.blog.hu/comments/rss2', { key: 'blog-hu:comments', format: 'rss' }],
  ['https://example.blog.hu/comments/rss', { key: 'blog-hu:comments', format: 'rss' }],
  ['https://example.blog.hu/comments/comments/rss', { key: 'blog-hu:comments', format: 'rss' }],
  ['https://example.blog.hu/comments/comments/rss2', { key: 'blog-hu:comments', format: 'rss' }],
  ['https://example.blog.hu/comments/atom', { key: 'blog-hu:comments', format: 'atom' }],
  [
    'https://example.blog.hu/2013/06/30/example_post/rss2',
    { key: 'blog-hu:post-comments', format: 'rss' },
  ],
  [
    'https://example.blog.hu/2013/06/30/example_post/atom',
    { key: 'blog-hu:post-comments', format: 'atom' },
  ],
  [
    'http://example.blog.hu/2013/06/30/example_post/atom',
    { key: 'blog-hu:post-comments', format: 'atom' },
  ],
  ['https://example.blog.hu/rss/tags/example', { key: 'blog-hu:tag', format: 'rss' }],
  ['https://example.blog.hu/rss/tags/example%20tag', { key: 'blog-hu:tag', format: 'rss' }],
  ['https://example.blog.hu/atom/tags/example', { key: 'blog-hu:tag', format: 'atom' }],
  ['https://blog.hu/user/12345/rss', { key: 'blog-hu:user' }],
  ['https://blog.hu/user/12345/rss?token=0123456789abcdef', { key: 'blog-hu:user' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://example.blog.hu/comments/comments/rss2/', { key: 'blog-hu:comments', format: 'rss' }],
  ['https://example.blog.hu/rss/tags/example/', { key: 'blog-hu:tag', format: 'rss' }],
  ['https://www.blog.hu/user/12345/rss', { key: 'blog-hu:user' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.blog.hu/rss', 'https://example.blog.hu/rss2'],
  ['https://example.blog.hu/xml/rss2', 'https://example.blog.hu/rss2'],
  ['http://example.blog.hu/rss', 'http://example.blog.hu/rss2'],
  ['https://example.blog.hu/comments/rss', 'https://example.blog.hu/comments/rss2'],
  ['https://example.blog.hu/comments/comments/rss', 'https://example.blog.hu/comments/rss2'],
  ['https://example.blog.hu/comments/comments/rss2', 'https://example.blog.hu/comments/rss2'],
  ['http://blog.hu/user/12345/rss', 'https://blog.hu/user/12345/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.blog.hu/user/12345/rss', 'https://blog.hu/user/12345/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://bob.blog.hu/', 'blog', { blog: 'bob', domain: 'blog.hu', scheme: 'https' }],
  [
    'https://carol.blog.hu/2026/09/30/blog_vs_imdb',
    'blog',
    {
      blog: 'carol',
      domain: 'blog.hu',
      year: '2026',
      month: '09',
      day: '30',
      slug: 'blog_vs_imdb',
      scheme: 'https',
    },
  ],
  [
    'https://example.blog.hu/tags/example%20tag',
    'blog',
    { blog: 'example', domain: 'blog.hu', tag: 'example tag', scheme: 'https' },
  ],
  ['https://blog.hu/user/654321', 'user', { userId: '654321' }],
  [
    'https://example.blog.hu/2013/06/30/example_post',
    'blog',
    {
      blog: 'example',
      domain: 'blog.hu',
      year: '2013',
      month: '06',
      day: '30',
      slug: 'example_post',
      scheme: 'https',
    },
  ],
  [
    'http://example.blog.hu/tags/example%20tag',
    'blog',
    { blog: 'example', domain: 'blog.hu', tag: 'example tag', scheme: 'http' },
  ],
  ['http://bob.blog.hu/', 'blog', { blog: 'bob', domain: 'blog.hu', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.blog.hu/User/654321/', 'user', { userId: '654321' }],
  ['http://www.blog.hu/user/654321', 'user', { userId: '654321' }],
  [
    'https://carol.blog.hu/2026/09/30/blog_vs_imdb/',
    'blog',
    {
      blog: 'carol',
      domain: 'blog.hu',
      year: '2026',
      month: '09',
      day: '30',
      slug: 'blog_vs_imdb',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.hu/user/alice',
  'https://blog.hu/',
  'https://www.blog.hu/',
  'https://a.bob.blog.hu/',
  'https://example.com/user/654321',
  'https://example.com/',
  'not-a-url',
]

describe('blogHu', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = blogHu.feeds.readUrl(value)

      expect(blogHu.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the front page of a blog', () => {
      const value = 'https://example.blog.hu/'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://example.blog.hu/2013/06/30/example_post'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://example.blog.hu/tags/example'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user profile', () => {
      const value = 'https://blog.hu/user/12345'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on a blog', () => {
      const value = 'https://example.blog.hu/user/12345/rss'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://blog.hu/rss2'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.blog.hu/rss2'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://a.example.blog.hu/rss2'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another host', () => {
      const value = 'https://example.com/rss2'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post year that is not four digits', () => {
      const value = 'https://example.blog.hu/13/06/30/example_post/rss2'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post month that is not two digits', () => {
      const value = 'https://example.blog.hu/2013/6/30/example_post/rss2'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post day that is not two digits', () => {
      const value = 'https://example.blog.hu/2013/06/3/example_post/rss2'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for four segments that are no dated post path', () => {
      const value = 'https://example.blog.hu/page/about/the/authors/atom'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user id that is not digits', () => {
      const value = 'https://blog.hu/user/alice/rss'

      expect(blogHu.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(blogHu.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a blog', () => {
      const value = 'https://example.blog.hu/2013/06/30/example_post'
      const expected = 'https://example.blog.hu/rss2'
      const pageFeeds = blogHu.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a blog', () => {
      const value = 'https://example.blog.hu/2013/06/30/example_post'
      const expected = 'https://example.blog.hu/atom'
      const pageFeeds = blogHu.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'atom' })).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://example.blog.hu/'
      const expected = 'http://example.blog.hu/rss2'
      const pageFeeds = blogHu.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the RSS comments feed of a blog', () => {
      const value = 'https://example.blog.hu/'
      const expected = 'https://example.blog.hu/comments/rss2'
      const pageFeeds = blogHu.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom comments feed of a blog', () => {
      const value = 'https://example.blog.hu/'
      const expected = 'https://example.blog.hu/comments/atom'
      const pageFeeds = blogHu.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { format: 'atom' })).toBe(expected)
    })

    it('should build the RSS comments feed of a post', () => {
      const value = {
        year: '2013',
        month: '06',
        day: '30',
        slug: 'example_post',
      }
      const expected = 'https://example.blog.hu/2013/06/30/example_post/rss2'
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')

      expect(pageFeeds?.getFeedUrl('post-comments', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom comments feed of a post', () => {
      const value = {
        year: '2013',
        month: '06',
        day: '30',
        slug: 'example_post',
      }
      const expected = 'https://example.blog.hu/2013/06/30/example_post/atom'
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')

      expect(pageFeeds?.getFeedUrl('post-comments', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS feed of a tag', () => {
      const value = { tag: 'example' }
      const expected = 'https://example.blog.hu/rss/tags/example'
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')

      expect(pageFeeds?.getFeedUrl('tag', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = { tag: 'example' }
      const expected = 'https://example.blog.hu/atom/tags/example'
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')

      expect(pageFeeds?.getFeedUrl('tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a space in a tag', () => {
      const value = { tag: 'example tag' }
      const expected = 'https://example.blog.hu/rss/tags/example%20tag'
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')

      expect(pageFeeds?.getFeedUrl('tag', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = { userId: '12345' }
      const expected = 'https://blog.hu/user/12345/rss'

      expect(blogHu.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without the page of a blog', () => {
      const value = {}

      expect(blogHu.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = {}
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')

      expect(pageFeeds?.getFeedUrl('tag', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the user feed without a user id', () => {
      const value = {}

      expect(blogHu.feeds.getFeedUrl('user', { values: value })).toBeUndefined()
    })

    it('should return undefined for a post year that is not four digits', () => {
      const value = {
        year: '13',
        month: '06',
        day: '30',
        slug: 'example_post',
      }
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')
      const feedUrl = pageFeeds?.getFeedUrl('post-comments', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a post month that is not two digits', () => {
      const value = {
        year: '2013',
        month: '6',
        day: '30',
        slug: 'example_post',
      }
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')
      const feedUrl = pageFeeds?.getFeedUrl('post-comments', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a post day that is not two digits', () => {
      const value = {
        year: '2013',
        month: '06',
        day: '3',
        slug: 'example_post',
      }
      const pageFeeds = blogHu.feeds.forSite('https://example.blog.hu/')
      const feedUrl = pageFeeds?.getFeedUrl('post-comments', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for a user id that is not digits', () => {
      const value = { userId: 'alice' }

      expect(blogHu.feeds.getFeedUrl('user', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS posts feed at /rss2, /rss and /xml/rss2', () => {
      const value = 'https://example.blog.hu/'
      const expected: FeedSpellings = {
        uri: [
          'https://example.blog.hu/rss2',
          'https://example.blog.hu/rss',
          'https://example.blog.hu/xml/rss2',
        ],
        hint: { key: 'blog-hu:posts', format: 'rss' },
      }
      const pageFeeds = blogHu.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'rss' })).toEqual(expected)
    })

    it('should return the RSS comments feed at its four paths', () => {
      const value = 'https://example.blog.hu/'
      const expected: FeedSpellings = {
        uri: [
          'https://example.blog.hu/comments/rss2',
          'https://example.blog.hu/comments/rss',
          'https://example.blog.hu/comments/comments/rss',
          'https://example.blog.hu/comments/comments/rss2',
        ],
        hint: { key: 'blog-hu:comments', format: 'rss' },
      }
      const pageFeeds = blogHu.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('comments', { format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = blogHu.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [blogHu])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://example.blog.hu/rss2'

      expect(getMainFeedUrl(value, [blogHu])).toBe(value)
    })

    it('should keep a posts feed on its main URL over http', () => {
      const value = 'http://example.blog.hu/rss2'

      expect(getMainFeedUrl(value, [blogHu])).toBe(value)
    })

    it('should keep an Atom posts feed', () => {
      const value = 'https://example.blog.hu/atom'

      expect(getMainFeedUrl(value, [blogHu])).toBe(value)
    })

    it('should keep a post comments feed', () => {
      const value = 'https://example.blog.hu/2013/06/30/example_post/rss2'

      expect(getMainFeedUrl(value, [blogHu])).toBe(value)
    })

    it('should keep a user feed with a token', () => {
      const value = 'https://blog.hu/user/12345/rss?token=0123456789abcdef'

      expect(getMainFeedUrl(value, [blogHu])).toBe(value)
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://blog.hu/rss'

      expect(getMainFeedUrl(value, [blogHu])).toBeUndefined()
    })

    it('should return undefined for a user id that is not digits', () => {
      const value = 'http://blog.hu/user/alice/rss'

      expect(getMainFeedUrl(value, [blogHu])).toBeUndefined()
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.example.blog.hu/rss2'
      const expected = 'http://example.blog.hu/rss2'

      expect(getMainFeedUrl(value, [blogHu])).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [blogHu])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = blogHu.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(blogHu.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.blog.hu/Tags/example%20tag'
      const page = blogHu.pages.readUrl(value)

      expect(page?.key).toBe('blog')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = blogHu.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
