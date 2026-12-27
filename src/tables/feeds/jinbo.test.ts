import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedFormat } from '../../types.js'
import { jinbo } from './jinbo.js'

type JinboKey = Parameters<typeof jinbo.getFeedUrl>[0]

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
  ['http://blog.jinbo.net/bobworld/rss', 'http://blog.jinbo.net/bobworld/rss'],
  [
    'http://blog.jinbo.net/alice/atom/response/1234',
    'http://blog.jinbo.net/alice/atom/response/1234',
  ],
  ['http://blog.jinbo.net/alice/rss/comment', 'http://blog.jinbo.net/alice/rss/comment'],
  ['http://blog.jinbo.net/alice/rss/line', 'http://blog.jinbo.net/alice/rss/line'],
  ['http://blog.jinbo.net/alice/atom/line', 'http://blog.jinbo.net/alice/atom/line'],
]

const feedLeftAloneUrls = ['http://blog.jinbo.net/bobworld/atom/']

describe('jinbo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(jinbo, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.jinbo.net/bobworld'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://blog.jinbo.net/erindialogue/category/5'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the RSS spelling of a tag feed', () => {
      const value = 'https://blog.jinbo.net/alice/rss/tag/32745'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a format no row names', () => {
      const value = 'https://blog.jinbo.net/bobworld/rdf'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section no row names', () => {
      const value = 'https://blog.jinbo.net/bobworld/rss/other'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comments feed with a post id', () => {
      const value = 'https://blog.jinbo.net/bobworld/rss/comment/1234'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a blog', () => {
      const value = 'https://blog.jinbo.net/rss'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the apex domain', () => {
      const value = 'https://jinbo.net/bobworld/rss'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/bobworld/rss'

      expect(jinbo.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(blogFeedCases)(
      'should build the %s feed of a blog as %s',
      (value, format, expected) => {
        const params = { username: 'alice' }

        expect(jinbo.getFeedUrl(value, { values: params, format })).toBe(expected)
      },
    )

    it('should build the RSS feed of a category', () => {
      const value = {
        username: 'alice',
        categoryId: '5',
      }
      const expected = 'https://blog.jinbo.net/alice/rss/category/5'

      expect(jinbo.getFeedUrl('category', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = {
        username: 'alice',
        categoryId: '5',
      }
      const expected = 'https://blog.jinbo.net/alice/atom/category/5'

      expect(jinbo.getFeedUrl('category', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the Atom feed of a tag', () => {
      const value = {
        username: 'alice',
        tag: '32745',
      }
      const expected = 'https://blog.jinbo.net/alice/atom/tag/32745'

      expect(jinbo.getFeedUrl('tag', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS responses feed of a post', () => {
      const value = {
        username: 'alice',
        postId: '1234',
      }
      const expected = 'https://blog.jinbo.net/alice/rss/response/1234'

      expect(jinbo.getFeedUrl('post-responses', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom responses feed of a post', () => {
      const value = {
        username: 'alice',
        postId: '1234',
      }
      const expected = 'https://blog.jinbo.net/alice/atom/response/1234'

      expect(jinbo.getFeedUrl('post-responses', { values: value, format: 'atom' })).toBe(expected)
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

      expect(jinbo.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(expected)
    })

    it('should return the RSS posts feed with its format when none is given', () => {
      const value = { username: 'bobworld' }
      const expected: FeedEntry = {
        uri: 'https://blog.jinbo.net/bobworld/rss',
        hint: {
          key: 'jinbo:posts',
          format: 'rss',
        },
      }

      expect(jinbo.getFeedEntry('posts', { values: value })).toEqual(expected)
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

      expect(jinbo.getFeedEntry('post-responses', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(jinbo.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(jinbo, [value, expected], false)
    })

    it('should return undefined for a posts feed with a trailing slash', () => {
      const value = 'http://blog.jinbo.net/bobworld/atom/'

      expect(jinbo.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a blog page over http', () => {
      const value = 'http://blog.jinbo.net/bobworld'

      expect(jinbo.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for the RSS spelling of a tag feed over http', () => {
      const value = 'http://blog.jinbo.net/alice/rss/tag/32745'

      expect(jinbo.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
