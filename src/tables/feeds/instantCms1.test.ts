import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { instantCms1 } from './instantCms1.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.com/rss/content/all/feed.rss', { key: 'instant-cms-1:articles' }],
  ['https://example.com/rss/blogs/all/feed.rss', { key: 'instant-cms-1:section' }],
  ['https://example.com/rss/board/all/feed.rss', { key: 'instant-cms-1:section' }],
  ['https://example.com/rss/catalog/all/feed.rss', { key: 'instant-cms-1:section' }],
  ['https://example.com/rss/comments/all/feed.rss', { key: 'instant-cms-1:section' }],
  ['https://example.com/rss/forum/all/feed.rss', { key: 'instant-cms-1:section' }],
  ['https://example.com/rss/maps/all/feed.rss', { key: 'instant-cms-1:section' }],
  ['https://example.com/rss/content/2/feed.rss', { key: 'instant-cms-1:category' }],
  ['https://example.com/rss/blogs/2/feed.rss', { key: 'instant-cms-1:category' }],
  ['https://example.com/rss/board/2/feed.rss', { key: 'instant-cms-1:category' }],
  ['https://example.com/rss/catalog/2/feed.rss', { key: 'instant-cms-1:category' }],
  ['https://example.com/rss/forum/2/feed.rss', { key: 'instant-cms-1:category' }],
  ['https://example.com/rss/maps/2/feed.rss', { key: 'instant-cms-1:category' }],
  ['https://example.com/rss/comments/article-12/feed.rss', { key: 'instant-cms-1:item-comments' }],
  ['https://example.com/rss/comments/boarditem-5/feed.rss', { key: 'instant-cms-1:item-comments' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://example.com/rss/content/2/feed.rss', 'http://example.com/rss/content/2/feed.rss'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://example.com/rss/example/all/feed.rss',
  'https://example.com/rss/content/example/feed.rss',
  'https://example.com/rss/comments/2/feed.rss',
  'https://example.com/rss/feed.rss',
]

describe('instantCms1', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s on any host', (value, expected) => {
      expect(instantCms1.getFeedHint(value, { isAnyHost: true })).toEqual(expected)
    })

    it.each(feedClaimCases)('should return undefined for %s, which names no platform', (value) => {
      expect(instantCms1.getFeedHint(value)).toBeUndefined()
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s on any host', (value) => {
      expect(instantCms1.getFeedHint(value, { isAnyHost: true })).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of articles', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss/content/all/feed.rss'

      expect(instantCms1.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'blogs',
      }
      const expected = 'https://example.com/rss/blogs/all/feed.rss'

      expect(instantCms1.getFeedUrl('section', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'content',
        categoryId: '2',
      }
      const expected = 'https://example.com/rss/content/2/feed.rss'

      expect(instantCms1.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the comments feed of an ad', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        adId: '5',
      }
      const expected = 'https://example.com/rss/comments/boarditem-5/feed.rss'

      expect(instantCms1.getFeedUrl('item-comments', { values: value })).toBe(expected)
    })

    it('should build the comments feed of an item', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        itemKind: 'article',
        itemId: '12',
      }
      const expected = 'https://example.com/rss/comments/article-12/feed.rss'

      expect(instantCms1.getFeedUrl('item-comments', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as %s', (value, expected) => {
      expect(instantCms1.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })
  })
})
