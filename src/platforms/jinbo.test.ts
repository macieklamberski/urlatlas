import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedFormat } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { jinbo } from './jinbo.js'

type JinboKey = Parameters<typeof jinbo.feeds.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://blog.jinbo.net/erindialogue/rss/category/5',
    {
      key: 'jinbo:category',
      format: 'rss',
    },
  ],
  [
    'https://blog.jinbo.net/erindialogue/atom/category/5',
    {
      key: 'jinbo:category',
      format: 'atom',
    },
  ],
  [
    'https://blog.jinbo.net/carol/atom/category/%EC%A1%B0%EB%AF%B8%EA%B4%80%EA%B3%84',
    {
      key: 'jinbo:category',
      format: 'atom',
    },
  ],
  [
    'https://blog.jinbo.net/frank40/atom/tag/32745',
    {
      key: 'jinbo:tag',
      format: 'atom',
    },
  ],
  [
    'https://blog.jinbo.net/alice/atom/tag/toward%20a%20global%20autonomous%20university',
    {
      key: 'jinbo:tag',
      format: 'atom',
    },
  ],
  [
    'https://blog.jinbo.net/bobworld/rss',
    {
      key: 'jinbo:posts',
      format: 'rss',
    },
  ],
  [
    'https://blog.jinbo.net/bobworld/atom',
    {
      key: 'jinbo:posts',
      format: 'atom',
    },
  ],
  [
    'http://blog.jinbo.net/bobworld/rss',
    {
      key: 'jinbo:posts',
      format: 'rss',
    },
  ],
  [
    'https://blog.jinbo.net/dave/rss/response',
    {
      key: 'jinbo:responses',
      format: 'rss',
    },
  ],
  [
    'https://blog.jinbo.net/dave/atom/response',
    {
      key: 'jinbo:responses',
      format: 'atom',
    },
  ],
  [
    'https://blog.jinbo.net/alice/rss/response/1234',
    {
      key: 'jinbo:post-responses',
      format: 'rss',
    },
  ],
  [
    'http://blog.jinbo.net/alice/atom/response/1234',
    {
      key: 'jinbo:post-responses',
      format: 'atom',
    },
  ],
  [
    'https://blog.jinbo.net/alice/rss/comment',
    {
      key: 'jinbo:comments',
      format: 'rss',
    },
  ],
  [
    'https://blog.jinbo.net/alice/atom/comment',
    {
      key: 'jinbo:comments',
      format: 'atom',
    },
  ],
  [
    'https://blog.jinbo.net/alice/rss/trackback',
    {
      key: 'jinbo:trackbacks',
      format: 'rss',
    },
  ],
  [
    'https://blog.jinbo.net/alice/atom/trackback',
    {
      key: 'jinbo:trackbacks',
      format: 'atom',
    },
  ],
  [
    'http://blog.jinbo.net/alice/rss/line',
    {
      key: 'jinbo:lines',
      format: 'rss',
    },
  ],
  [
    'https://blog.jinbo.net/alice/atom/line',
    {
      key: 'jinbo:lines',
      format: 'atom',
    },
  ],
]

const blogFeedCases: Array<[JinboKey, FeedFormat, string]> = [
  ['posts', 'rss', 'https://blog.jinbo.net/alice/rss'],
  ['posts', 'atom', 'https://blog.jinbo.net/alice/atom'],
  ['responses', 'rss', 'https://blog.jinbo.net/alice/rss/response'],
  ['responses', 'atom', 'https://blog.jinbo.net/alice/atom/response'],
  ['comments', 'rss', 'https://blog.jinbo.net/alice/rss/comment'],
  ['comments', 'atom', 'https://blog.jinbo.net/alice/atom/comment'],
  ['trackbacks', 'rss', 'https://blog.jinbo.net/alice/rss/trackback'],
  ['trackbacks', 'atom', 'https://blog.jinbo.net/alice/atom/trackback'],
  ['lines', 'rss', 'https://blog.jinbo.net/alice/rss/line'],
  ['lines', 'atom', 'https://blog.jinbo.net/alice/atom/line'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://blog.jinbo.net/bobworld/rss', 'https://blog.jinbo.net/bobworld/rss'],
  [
    'http://blog.jinbo.net/alice/atom/response/1234',
    'https://blog.jinbo.net/alice/atom/response/1234',
  ],
  ['http://blog.jinbo.net/alice/rss/comment', 'https://blog.jinbo.net/alice/rss/comment'],
  ['http://blog.jinbo.net/alice/rss/line', 'https://blog.jinbo.net/alice/rss/line'],
  ['http://blog.jinbo.net/alice/atom/line', 'https://blog.jinbo.net/alice/atom/line'],
]

const feedLeftAloneUrls = ['http://blog.jinbo.net/bobworld/atom/']

const pageCases: Array<PageCase> = [
  [
    'https://blog.jinbo.net/alice',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/123',
    'post',
    { host: 'blog.jinbo.net', username: 'alice', postId: '123', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/AliceBlog',
    'blog',
    { host: 'blog.jinbo.net', username: 'AliceBlog', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/9',
    'category',
    { host: 'blog.jinbo.net', username: 'alice', categoryId: '9', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/여행 일기',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: '여행 일기', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/12345',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: '12345', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/%EC%9B%B9',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'https' },
  ],
  [
    'http://blog.jinbo.net/alice',
    'blog',
    { host: 'blog.jinbo.net', username: 'alice', scheme: 'http' },
  ],
  [
    'http://blog.jinbo.net/alice/123',
    'post',
    { host: 'blog.jinbo.net', username: 'alice', postId: '123', scheme: 'http' },
  ],
  [
    'https://blog.jinbo.net/aliceblog',
    'blog',
    { host: 'blog.jinbo.net', username: 'aliceblog', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/%EC%97%AC%ED%96%89',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: '여행', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/tag/nosuchtag',
    'tag',
    { host: 'blog.jinbo.net', username: 'alice', tag: 'nosuchtag', scheme: 'https' },
  ],
  [
    'https://blog.jinbo.net/alice/category/999',
    'category',
    { host: 'blog.jinbo.net', username: 'alice', categoryId: '999', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://blog.jinbo.net/alice/Category/9',
    'category',
    { host: 'blog.jinbo.net', username: 'alice', categoryId: '9', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.jinbo.net/',
  'https://blog.jinbo.net/favicon.ico',
  'https://www.blog.jinbo.net/alice',
  'https://www.jinbo.net/alice',
  'https://example.com/alice',
  'not-a-url',
]

describe('jinbo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = jinbo.feeds.readUrl(value)

      expect(jinbo.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.jinbo.net/bobworld'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://blog.jinbo.net/erindialogue/category/5'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the RSS spelling of a tag feed', () => {
      const value = 'https://blog.jinbo.net/alice/rss/tag/32745'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a format no row names', () => {
      const value = 'https://blog.jinbo.net/bobworld/rdf'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section no row names', () => {
      const value = 'https://blog.jinbo.net/bobworld/rss/other'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments feed with a post id', () => {
      const value = 'https://blog.jinbo.net/bobworld/rss/comment/1234'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a blog', () => {
      const value = 'https://blog.jinbo.net/rss'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the apex domain', () => {
      const value = 'https://jinbo.net/bobworld/rss'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/bobworld/rss'

      expect(jinbo.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(blogFeedCases)(
      'should build the %s feed of a blog as %s',
      (value, format, expected) => {
        const params = { username: 'alice' }

        expect(jinbo.feeds.getFeedUrl(value, { values: params, format })).toBe(expected)
      },
    )

    it('should build the RSS feed of a category', () => {
      const value = {
        username: 'alice',
        categoryId: '5',
      }
      const expected = 'https://blog.jinbo.net/alice/rss/category/5'

      expect(jinbo.feeds.getFeedUrl('category', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = {
        username: 'alice',
        categoryId: '5',
      }
      const expected = 'https://blog.jinbo.net/alice/atom/category/5'

      expect(jinbo.feeds.getFeedUrl('category', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the category feed without a category id', () => {
      const value = { username: 'alice' }

      expect(jinbo.feeds.getFeedUrl('category', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the Atom feed of a tag', () => {
      const value = {
        username: 'alice',
        tag: '32745',
      }
      const expected = 'https://blog.jinbo.net/alice/atom/tag/32745'

      expect(jinbo.feeds.getFeedUrl('tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode the spaces of a tag named by text', () => {
      const value = {
        username: 'alice',
        tag: 'toward a global autonomous university',
      }
      const expected =
        'https://blog.jinbo.net/alice/atom/tag/toward%20a%20global%20autonomous%20university'

      expect(jinbo.feeds.getFeedUrl('tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a non-ASCII tag', () => {
      const value = {
        username: 'alice',
        tag: '조미',
      }
      const expected = 'https://blog.jinbo.net/alice/atom/tag/%EC%A1%B0%EB%AF%B8'

      expect(jinbo.feeds.getFeedUrl('tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS responses feed of a post', () => {
      const value = {
        username: 'alice',
        postId: '1234',
      }
      const expected = 'https://blog.jinbo.net/alice/rss/response/1234'

      expect(jinbo.feeds.getFeedUrl('post-responses', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom responses feed of a post', () => {
      const value = {
        username: 'alice',
        postId: '1234',
      }
      const expected = 'https://blog.jinbo.net/alice/atom/response/1234'

      expect(jinbo.feeds.getFeedUrl('post-responses', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should escape a number sign in a username', () => {
      const value = { username: 'alice#b' }
      const expected = 'https://blog.jinbo.net/alice%23b/rss'

      expect(jinbo.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(jinbo.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom posts feed with its hint and format', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://blog.jinbo.net/alice/atom',
        hint: {
          key: 'jinbo:posts',
          format: 'atom',
        },
      }

      expect(jinbo.feeds.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(expected)
    })

    it('should return the RSS responses feed of a post with its hint and format', () => {
      const value = {
        username: 'alice',
        postId: '1234',
      }
      const expected: FeedEntry = {
        uri: 'https://blog.jinbo.net/alice/rss/response/1234',
        hint: {
          key: 'jinbo:post-responses',
          format: 'rss',
        },
      }

      expect(jinbo.feeds.getFeedEntry('post-responses', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [jinbo])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = jinbo.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [jinbo])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://blog.jinbo.net/bobworld/rss'

      expect(getMainFeedUrl(value, [jinbo])).toBe(value)
    })

    it('should return undefined for a posts feed with a trailing slash', () => {
      const value = 'http://blog.jinbo.net/bobworld/atom/'

      expect(getMainFeedUrl(value, [jinbo])).toBeUndefined()
    })

    it('should return undefined for a blog page over http', () => {
      const value = 'http://blog.jinbo.net/bobworld'

      expect(getMainFeedUrl(value, [jinbo])).toBeUndefined()
    })

    it('should return undefined for the RSS spelling of a tag feed over http', () => {
      const value = 'http://blog.jinbo.net/alice/rss/tag/32745'

      expect(getMainFeedUrl(value, [jinbo])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = jinbo.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(jinbo.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://blog.jinbo.net/alice/Category/9'
      const page = jinbo.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = jinbo.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
