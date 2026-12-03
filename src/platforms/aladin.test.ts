import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import { aladin } from './aladin.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://blog.aladin.co.kr/alice/rss', { key: 'aladin:posts' }],
  ['https://blog.aladin.co.kr/712345678/rss', { key: 'aladin:posts' }],
  ['http://blog.aladin.co.kr/alice/rss', { key: 'aladin:posts' }],
  ['https://blog.aladin.co.kr/712345678/category/12345678/rss', { key: 'aladin:category' }],
  ['http://blog.aladin.co.kr/712345678/category/12345678/rss', { key: 'aladin:category' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://blog.aladin.co.kr/alice/rss', 'https://blog.aladin.co.kr/alice/rss'],
  [
    'http://blog.aladin.co.kr/712345678/category/12345678/rss',
    'https://blog.aladin.co.kr/712345678/category/12345678/rss',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://blog.aladin.co.kr/Alice/rss', 'https://blog.aladin.co.kr/alice/rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://blog.aladin.co.kr/alice',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/712345678/',
    'blog',
    { host: 'blog.aladin.co.kr', username: '712345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/12345678',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/subscript',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/12345678',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/12345678?communitytype=MyPaper',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/abc',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'alice', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/ALICE/category/49178853',
    'category',
    { host: 'blog.aladin.co.kr', username: 'ALICE', categoryId: '49178853', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/ALICE',
    'blog',
    { host: 'blog.aladin.co.kr', username: 'ALICE', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/alice/category/12345678?communitytype=MyList',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
  [
    'https://blog.aladin.co.kr/ALICE/category/12345678',
    'category',
    { host: 'blog.aladin.co.kr', username: 'ALICE', categoryId: '12345678', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://blog.aladin.co.kr/alice/Category/12345678?CommunityType=AllView&page=2',
    'category',
    { host: 'blog.aladin.co.kr', username: 'alice', categoryId: '12345678', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://blog.aladin.co.kr/',
  'https://blog.aladin.co.kr/ScriptResource.axd',
  'https://www.blog.aladin.co.kr/alice',
  'https://www.aladin.co.kr/alice',
  'https://example.com/alice',
  'not-a-url',
]

describe('aladin', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = aladin.feeds.readUrl(value)

      expect(aladin.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

      expect(aladin.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should write the username in lowercase', () => {
      const value = { username: 'Alice' }
      const expected = 'https://blog.aladin.co.kr/alice/rss'

      expect(aladin.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed of a numeric user', () => {
      const value = { username: '712345678' }
      const expected = 'https://blog.aladin.co.kr/712345678/rss'

      expect(aladin.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should encode a slash in the username', () => {
      const value = { username: 'alice/bob' }
      const expected = 'https://blog.aladin.co.kr/alice%2Fbob/rss'

      expect(aladin.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(aladin.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should build the feed of a category', () => {
      const value = {
        username: 'alice',
        categoryId: '12345678',
      }
      const expected = 'https://blog.aladin.co.kr/alice/category/12345678/rss'

      expect(aladin.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should return undefined for the category feed without a category id', () => {
      const value = { username: 'alice' }

      expect(aladin.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })

    it('should return undefined for a username with a dot', () => {
      const value = { username: 'ScriptResource.axd' }

      expect(aladin.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for a category id that is not digits', () => {
      const value = {
        username: 'alice',
        categoryId: 'books',
      }

      expect(aladin.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = aladin.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [aladin])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://blog.aladin.co.kr/alice/rss'

      expect(getMainFeedUrl(value, [aladin])).toBe(value)
    })

    it('should keep a category feed already on its main URL', () => {
      const value = 'https://blog.aladin.co.kr/712345678/category/12345678/rss'

      expect(getMainFeedUrl(value, [aladin])).toBe(value)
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

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [aladin])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://blog.aladin.co.kr/alice/Category/12345678'
      const page = aladin.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = aladin.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(aladin.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = aladin.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
