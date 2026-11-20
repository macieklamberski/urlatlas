import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { aladin } from './aladin.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://blog.aladin.co.kr/alice/rss', { key: 'aladin:posts' }],
  ['https://blog.aladin.co.kr/712345678/rss', { key: 'aladin:posts' }],
  ['http://blog.aladin.co.kr/alice/rss', { key: 'aladin:posts' }],
  ['https://blog.aladin.co.kr/712345678/category/12345678/rss', { key: 'aladin:category' }],
  ['http://blog.aladin.co.kr/712345678/category/12345678/rss', { key: 'aladin:category' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['http://blog.aladin.co.kr/alice/rss', 'https://blog.aladin.co.kr/alice/rss'],
  [
    'http://blog.aladin.co.kr/712345678/category/12345678/rss',
    'https://blog.aladin.co.kr/712345678/category/12345678/rss',
  ],
]

describe('aladin', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(aladin.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.aladin.co.kr/alice'

      expect(aladin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://blog.aladin.co.kr/alice/category/12345678'

      expect(aladin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file under a category', () => {
      const value = 'https://blog.aladin.co.kr/alice/category/12345678/atom'

      expect(aladin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a bookstore feed', () => {
      const value = 'https://www.aladin.co.kr/rss/new_all/798'

      expect(aladin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(aladin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://blog.aladin.co.kr/ScriptResource.axd/rss'

      expect(aladin.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'https://blog.aladin.co.kr/alice/category/books/rss'

      expect(aladin.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = { username: 'alice' }
      const expected = 'https://blog.aladin.co.kr/alice/rss'

      expect(aladin.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should build the posts feed of a numeric user', () => {
      const value = { username: '712345678' }
      const expected = 'https://blog.aladin.co.kr/712345678/rss'

      expect(aladin.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should encode a slash in the username', () => {
      const value = { username: 'alice/bob' }
      const expected = 'https://blog.aladin.co.kr/alice%2Fbob/rss'

      expect(aladin.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(aladin.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should build the feed of a category', () => {
      const value = {
        username: 'alice',
        categoryId: '12345678',
      }
      const expected = 'https://blog.aladin.co.kr/alice/category/12345678/rss'

      expect(aladin.feeds.getFeedUrl('category', value)).toBe(expected)
    })

    it('should return undefined for the category feed without a category id', () => {
      const value = { username: 'alice' }

      expect(aladin.feeds.getFeedUrl('category', value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = { username: 'ScriptResource.axd' }

      expect(aladin.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = {
        username: 'alice',
        categoryId: 'books',
      }

      expect(aladin.feeds.getFeedUrl('category', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [aladin])).toBe(expected)
    })

    it('should return undefined for a posts feed already on its main URL', () => {
      const value = 'https://blog.aladin.co.kr/alice/rss'

      expect(getMainFeedUrl(value, [aladin])).toBeUndefined()
    })

    it('should return undefined for a category feed already on its main URL', () => {
      const value = 'https://blog.aladin.co.kr/712345678/category/12345678/rss'

      expect(getMainFeedUrl(value, [aladin])).toBeUndefined()
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://blog.aladin.co.kr/alice'

      expect(getMainFeedUrl(value, [aladin])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice/rss'

      expect(getMainFeedUrl(value, [aladin])).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'http://blog.aladin.co.kr/ScriptResource.axd/rss'

      expect(getMainFeedUrl(value, [aladin])).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'http://blog.aladin.co.kr/alice/category/books/rss'

      expect(getMainFeedUrl(value, [aladin])).toBeUndefined()
    })
  })
})
