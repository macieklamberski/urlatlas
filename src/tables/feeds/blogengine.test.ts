import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import type { FeedBuildOptions } from '../../types.js'
import { blogengine } from './blogengine.js'

type BlogengineKey = Parameters<typeof blogengine.getFeedUrl>[0]

type FeedPick = Pick<FeedBuildOptions, 'format' | 'variant'>

const feedKeyCases: Array<[string, BlogengineKey]> = [
  ['https://example.com/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b', 'category'],
  [
    'https://example.com/category/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
    'category',
  ],
  [
    'https://example.com/blog/category/feed/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
    'category',
  ],
  ['https://example.com/blog/category/feed/Gardening.aspx', 'category'],
  ['https://example.com/category/feed/Gardening', 'category'],
  ['https://example.com/syndication.axd?tag=tomatoes', 'tag'],
  ['https://example.com/syndication.axd?author=anna', 'author'],
  [
    'https://example.com/syndication.axd?post=27aa889f-cc02-4a0e-9c73-618e4511eb4d',
    'post-comments',
  ],
  ['https://example.com/post/feed/2014/06/05/Winter-sowing.aspx', 'post-comments'],
  ['https://example.com/post/feed/winter-sowing', 'post-comments'],
  ['https://example.com/syndication.axd?comments=true', 'comments'],
  ['https://example.com/syndication.axd?comments=show', 'comments'],
  ['https://example.com/syndication.axd', 'posts'],
  ['https://example.com/blog/syndication.axd?format=rss', 'posts'],
  ['https://example.com/syndication.axd?format=atom', 'posts'],
  ['https://example.com/Syndication.axd?format=ATOM', 'posts'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/category/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
    'https://example.com/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
  ],
  [
    'https://example.com/blog/category/feed/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
    'https://example.com/blog/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
  ],
  [
    'https://example.com/syndication.axd?comments=show',
    'https://example.com/syndication.axd?comments=true',
  ],
  ['https://example.com/syndication.axd', 'https://example.com/syndication.axd'],
  [
    'https://example.com/syndication.axd?format=rss',
    'https://example.com/syndication.axd?format=rss',
  ],
  [
    'https://example.com/Syndication.axd?format=ATOM',
    'https://example.com/syndication.axd?format=atom',
  ],
]

const feedBuildCases: Array<[BlogengineKey, UrlValues, string]> = [
  ['posts', { scheme: 'https', host: 'example.com' }, 'https://example.com/syndication.axd'],
  [
    'comments',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'https://example.com/blog/syndication.axd?comments=true',
  ],
  [
    'category',
    { scheme: 'https', host: 'example.com', categoryId: '63d6b200-9917-4949-ae5f-1f192b8bc98b' },
    'https://example.com/syndication.axd?category=63d6b200-9917-4949-ae5f-1f192b8bc98b',
  ],
  [
    'category',
    { scheme: 'https', host: 'example.com', base: ['blog'], category: 'Gardening' },
    'https://example.com/blog/category/feed/Gardening',
  ],
  [
    'post-comments',
    { scheme: 'https', host: 'example.com', post: ['winter-sowing'] },
    'https://example.com/post/feed/winter-sowing',
  ],
  [
    'tag',
    { scheme: 'https', host: 'example.com', tag: 'tomatoes' },
    'https://example.com/syndication.axd?tag=tomatoes',
  ],
  [
    'author',
    { scheme: 'https', host: 'example.com', author: 'anna' },
    'https://example.com/syndication.axd?author=anna',
  ],
  [
    'post-comments',
    { scheme: 'https', host: 'example.com', postId: '27aa889f-cc02-4a0e-9c73-618e4511eb4d' },
    'https://example.com/syndication.axd?post=27aa889f-cc02-4a0e-9c73-618e4511eb4d',
  ],
]

const feedPickedCases: Array<[BlogengineKey, UrlValues, FeedPick, string]> = [
  [
    'posts',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    { format: 'rss' },
    'https://example.com/blog/syndication.axd?format=rss',
  ],
  [
    'posts',
    { scheme: 'https', host: 'example.com' },
    { format: 'atom' },
    'https://example.com/syndication.axd?format=atom',
  ],
  [
    'category',
    { scheme: 'https', host: 'example.com', category: 'Gardening' },
    { variant: 'aspx' },
    'https://example.com/category/feed/Gardening.aspx',
  ],
  [
    'post-comments',
    { scheme: 'https', host: 'example.com', post: ['2014', '06', '05', 'Winter-sowing'] },
    { variant: 'aspx' },
    'https://example.com/post/feed/2014/06/05/Winter-sowing.aspx',
  ],
]

// The row decides the variant and the format a caller asks for.
const feedRowCases: Array<[string, Record<string, unknown>]> = [
  [
    'https://example.com/category/feed/Gardening.aspx',
    {
      values: { category: 'Gardening', scheme: 'https', host: 'example.com' },
      row: expect.objectContaining({
        main: '{scheme}://{host}{/base*}/category/feed/{category}.aspx',
        variant: 'aspx',
      }),
    },
  ],
  [
    'https://example.com/category/feed/Gardening',
    {
      values: { category: 'Gardening', scheme: 'https', host: 'example.com' },
      row: expect.objectContaining({ main: '{scheme}://{host}{/base*}/category/feed/{category}' }),
    },
  ],
  [
    'https://example.com/post/feed/winter-sowing.aspx',
    {
      values: { post: ['winter-sowing'], scheme: 'https', host: 'example.com' },
      row: expect.objectContaining({
        main: '{scheme}://{host}{/base*}/post/feed{/post*}.aspx',
        variant: 'aspx',
      }),
    },
  ],
  [
    'https://example.com/post/feed/winter-sowing',
    {
      values: { post: ['winter-sowing'], scheme: 'https', host: 'example.com' },
      row: expect.objectContaining({ main: '{scheme}://{host}{/base*}/post/feed{/post*}' }),
    },
  ],
  [
    'https://example.com/syndication.axd',
    {
      values: { scheme: 'https', host: 'example.com' },
      row: expect.objectContaining({ main: '{scheme}://{host}{/base*}/syndication.axd' }),
    },
  ],
  [
    'https://example.com/syndication.axd?format=rss',
    {
      values: { scheme: 'https', host: 'example.com' },
      row: expect.objectContaining({
        main: '{scheme}://{host}{/base*}/syndication.axd?format=rss',
        format: 'rss',
      }),
    },
  ],
  [
    'https://example.com/syndication.axd?format=atom',
    {
      values: { scheme: 'https', host: 'example.com' },
      row: expect.objectContaining({
        main: '{scheme}://{host}{/base*}/syndication.axd?format=atom',
        format: 'atom',
      }),
    },
  ],
]

describe('blogengine', () => {
  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = blogengine.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it.each(feedRowCases)('should read the row of %s', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = blogengine.readUrl(value, options)

      expect(feed).toEqual(expect.objectContaining(expected))
    })
  })

  describe('getFeedHint', () => {
    it('should return undefined for a feed, since any site can carry its path', () => {
      const value = 'https://example.com/blog/syndication.axd?format=rss'

      expect(blogengine.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      const options = { isAnyHost: true }

      expect(blogengine.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(blogengine.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it.each(feedPickedCases)(
      'should build the %s feed of %o for %o',
      (key, value, pick, expected) => {
        expect(blogengine.getFeedUrl(key, { values: value, ...pick })).toBe(expected)
      },
    )
  })
})
