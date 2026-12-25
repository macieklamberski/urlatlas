import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { aladin } from './aladin.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://blog.aladin.co.kr/alice/rss', { key: 'aladin:posts' }],
  ['https://blog.aladin.co.kr/712345678/rss', { key: 'aladin:posts' }],
  ['http://blog.aladin.co.kr/alice/rss', { key: 'aladin:posts' }],
  ['https://blog.aladin.co.kr/712345678/category/12345678/rss', { key: 'aladin:category' }],
  ['http://blog.aladin.co.kr/712345678/category/12345678/rss', { key: 'aladin:category' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://blog.aladin.co.kr/alice/rss', 'http://blog.aladin.co.kr/alice/rss'],
  [
    'http://blog.aladin.co.kr/712345678/category/12345678/rss',
    'http://blog.aladin.co.kr/712345678/category/12345678/rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://blog.aladin.co.kr/Alice/rss', 'https://blog.aladin.co.kr/alice/rss'],
]

describe('aladin', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(aladin, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://blog.aladin.co.kr/alice'

      expect(aladin.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category page', () => {
      const value = 'https://blog.aladin.co.kr/alice/category/12345678'

      expect(aladin.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another file under a category', () => {
      const value = 'https://blog.aladin.co.kr/alice/category/12345678/atom'

      expect(aladin.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a bookstore feed', () => {
      const value = 'https://www.aladin.co.kr/rss/new_all/798'

      expect(aladin.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(aladin.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'https://blog.aladin.co.kr/ScriptResource.axd/rss'

      expect(aladin.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'https://blog.aladin.co.kr/alice/category/books/rss'

      expect(aladin.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = { username: 'alice' }
      const expected = 'https://blog.aladin.co.kr/alice/rss'

      expect(aladin.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should write the username in lowercase', () => {
      const value = { username: 'Alice' }
      const expected = 'https://blog.aladin.co.kr/alice/rss'

      expect(aladin.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a numeric user', () => {
      const value = { username: '712345678' }
      const expected = 'https://blog.aladin.co.kr/712345678/rss'

      expect(aladin.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        username: 'alice',
        categoryId: '12345678',
      }
      const expected = 'https://blog.aladin.co.kr/alice/category/12345678/rss'

      expect(aladin.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for a username with a dot', () => {
      const value = { username: 'ScriptResource.axd' }

      expect(aladin.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = {
        username: 'alice',
        categoryId: 'books',
      }

      expect(aladin.getFeedUrl('category', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(aladin, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'http://blog.aladin.co.kr/alice'

      expect(aladin.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice/rss'

      expect(aladin.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = 'http://blog.aladin.co.kr/ScriptResource.axd/rss'

      expect(aladin.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = 'http://blog.aladin.co.kr/alice/category/books/rss'

      expect(aladin.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(aladin, [value, expected], true)
      })
    })
  })
})
