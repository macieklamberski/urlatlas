import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { dotclear } from './dotclear.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.com/feed/atom', { key: 'dotclear:posts', format: 'atom' }],
  ['https://example.com/feed/rss2', { key: 'dotclear:posts', format: 'rss' }],
  ['https://example.com/feed/atom/comments', { key: 'dotclear:comments', format: 'atom' }],
  ['https://example.com/feed/rss2/comments', { key: 'dotclear:comments', format: 'rss' }],
  ['https://example.com/feed/atom/comments/17', { key: 'dotclear:post-comments', format: 'atom' }],
  ['https://example.com/feed/rss2/comments/17', { key: 'dotclear:post-comments', format: 'rss' }],
  [
    'https://example.com/feed/category/Travel/Alps/atom',
    { key: 'dotclear:category', format: 'atom' },
  ],
  [
    'https://example.com/feed/category/Travel/Alps/rss2',
    { key: 'dotclear:category', format: 'rss' },
  ],
  [
    'https://example.com/feed/category/Travel/Alps/atom/comments',
    { key: 'dotclear:category-comments', format: 'atom' },
  ],
  [
    'https://example.com/feed/category/Travel/Alps/rss2/comments',
    { key: 'dotclear:category-comments', format: 'rss' },
  ],
  ['https://example.com/feed/tag/spring/atom', { key: 'dotclear:tag', format: 'atom' }],
  ['https://example.com/feed/tag/spring/rss2', { key: 'dotclear:tag', format: 'rss' }],
  [
    'https://example.com/feed/tag/spring/atom/comments',
    { key: 'dotclear:tag-comments', format: 'atom' },
  ],
  [
    'https://example.com/feed/tag/spring/rss2/comments',
    { key: 'dotclear:tag-comments', format: 'rss' },
  ],
  ['https://example.com/feed/serie/Small%20walks/atom', { key: 'dotclear:series', format: 'atom' }],
  ['https://example.com/feed/serie/Small%20walks/rss2', { key: 'dotclear:series', format: 'rss' }],
  [
    'https://example.com/feed/serie/Small%20walks/atom/comments',
    { key: 'dotclear:series-comments', format: 'atom' },
  ],
  [
    'https://example.com/feed/serie/Small%20walks/rss2/comments',
    { key: 'dotclear:series-comments', format: 'rss' },
  ],
  ['https://example.com/feed/fr/atom', { key: 'dotclear:language', format: 'atom' }],
  ['https://example.com/feed/fr/rss2', { key: 'dotclear:language', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/photo/feed/atom', 'https://example.com/photo/feed/atom'],
  ['https://example.com/feed/tag/spring/atom/', 'https://example.com/feed/tag/spring/atom'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://example.com/feed',
  'https://example.com/feed/example/atom',
  'https://example.com/feed/atom/comments/example',
  'https://example.com/category/Travel',
]

describe('dotclear', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s on any host', (value, expected) => {
      expect(dotclear.getFeedHint(value, { isAnyHost: true })).toEqual(expected)
    })

    it.each(feedClaimCases)('should return undefined for %s, which names no platform', (value) => {
      expect(dotclear.getFeedHint(value)).toBeUndefined()
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s on any host', (value) => {
      expect(dotclear.getFeedHint(value, { isAnyHost: true })).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the posts of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/atom'

      expect(dotclear.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of the comments of a blog', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/atom/comments'

      expect(dotclear.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the feed of the comments of a post', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        postId: '17',
      }
      const expected = 'https://example.com/feed/atom/comments/17'

      expect(dotclear.getFeedUrl('post-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a category in another one', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: ['Travel', 'Alps'],
      }
      const expected = 'https://example.com/feed/category/Travel/Alps/atom'

      expect(dotclear.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the feed of the comments of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: ['Travel', 'Alps'],
      }
      const expected = 'https://example.com/feed/category/Travel/Alps/atom/comments'

      expect(dotclear.getFeedUrl('category-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'spring',
      }
      const expected = 'https://example.com/feed/tag/spring/atom'

      expect(dotclear.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the feed of the comments of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        tag: 'spring',
      }
      const expected = 'https://example.com/feed/tag/spring/atom/comments'

      expect(dotclear.getFeedUrl('tag-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a series', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        series: 'Small walks',
      }
      const expected = 'https://example.com/feed/serie/Small%20walks/atom'

      expect(dotclear.getFeedUrl('series', { values: value })).toBe(expected)
    })

    it('should build the feed of the comments of a series', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        series: 'Small walks',
      }
      const expected = 'https://example.com/feed/serie/Small%20walks/atom/comments'

      expect(dotclear.getFeedUrl('series-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a language', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        language: 'fr',
      }
      const expected = 'https://example.com/feed/fr/atom'

      expect(dotclear.getFeedUrl('language', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of a blog in a folder', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['photo'],
      }
      const expected = 'https://example.com/photo/feed/rss2'

      expect(dotclear.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expect(dotclear.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })
  })
})
