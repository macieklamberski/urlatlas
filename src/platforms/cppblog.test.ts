import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectSchemeRead } from './cases.js'
import { cppblog } from './cppblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://www.cppblog.com/alice/rss.aspx', { key: 'cppblog:posts' }],
  ['https://www.cppblog.com/alice/rss.aspx', { key: 'cppblog:posts' }],
  ['http://www.cppblog.com/alice/CommentsRSS.aspx', { key: 'cppblog:comments' }],
  ['https://www.cppblog.com/alice/CommentsRSS.aspx', { key: 'cppblog:comments' }],
  ['http://www.cppblog.com/alice/category/5356.html/rss', { key: 'cppblog:category' }],
  ['http://www.cppblog.com/alice/favorite/1914.html/rss', { key: 'cppblog:favorites' }],
  ['https://www.cppblog.com/alice/favorite/1914.html/rss', { key: 'cppblog:favorites' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://cppblog.com/alice/rss.aspx', { key: 'cppblog:posts' }],
  ['https://cppblog.com/alice/Rss.aspx', { key: 'cppblog:posts' }],
  ['http://cppblog.com/alice/category/5356.html/rss', { key: 'cppblog:category' }],
]

const pageCases: Array<PageCase> = [
  ['http://www.cppblog.com/alice/', 'blog', { username: 'alice' }],
  ['http://www.cppblog.com/alice/archive/2013/06/13/34178.html', 'blog', { username: 'alice' }],
  ['http://www.cppblog.com/AliceCode/', 'blog', { username: 'AliceCode' }],
  [
    'http://www.cppblog.com/alice/category/5356.html',
    'category',
    { username: 'alice', categoryId: '5356' },
  ],
  [
    'http://www.cppblog.com/alice/favorite/1914.html',
    'favorite',
    { username: 'alice', favoriteId: '1914' },
  ],
  ['http://www.cppblog.com/alice/archive/2013/06.html', 'blog', { username: 'alice' }],
  [
    'http://www.cppblog.com/alicecode/category/5356.html',
    'category',
    { username: 'alicecode', categoryId: '5356' },
  ],
  ['http://www.cppblog.com/aliasname/', 'blog', { username: 'aliasname' }],
  ['http://www.cppblog.com/alice', 'blog', { username: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['http://cppblog.com/alice/', 'blog', { username: 'alice' }],
  [
    'http://www.cppblog.com/alice/Category/5356.html',
    'category',
    { username: 'alice', categoryId: '5356' },
  ],
  ['https://cppblog.com/alice/', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'http://www.cppblog.com/login.aspx?ReturnURL=',
  'http://www.cppblog.com/',
  'http://m.cppblog.com/alice/',
  'https://example.com/alice/',
  'https://example.com/',
  'not-a-url',
]

describe('cppblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(cppblog, [value, expected], false)
    })

    it('should return undefined for a category page', () => {
      const value = 'http://www.cppblog.com/alice/category/5356.html'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog home', () => {
      const value = 'http://www.cppblog.com/alice/'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site feed', () => {
      const value = 'http://www.cppblog.com/rss.aspx'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a posts feed path one segment deeper', () => {
      const value = 'http://www.cppblog.com/alice/archive/rss.aspx'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a category feed without the page extension', () => {
      const value = 'http://www.cppblog.com/alice/category/5356/rss'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on another subdomain', () => {
      const value = 'http://m.cppblog.com/alice/rss.aspx'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/alice/rss.aspx'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a username with a hyphen', () => {
      const value = 'http://www.cppblog.com/alice-dev/rss.aspx'
      const expected: FeedHint = { key: 'cppblog:posts' }

      expect(cppblog.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a dot in the username', () => {
      const value = 'http://www.cppblog.com/robots.txt/rss.aspx'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the category id', () => {
      const value = 'http://www.cppblog.com/alice/category/boost.html/rss'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the favorites list id', () => {
      const value = 'http://www.cppblog.com/alice/favorite/boost.html/rss'

      expect(cppblog.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(cppblog, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
      }
      const expected = 'http://www.cppblog.com/alice/rss.aspx'

      expect(cppblog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the comments feed of a blog', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
      }
      const expected = 'http://www.cppblog.com/alice/CommentsRSS.aspx'

      expect(cppblog.feeds.getFeedUrl('comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a category', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
        categoryId: '5356',
      }
      const expected = 'http://www.cppblog.com/alice/category/5356.html/rss'

      expect(cppblog.feeds.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the feed of a favorites list', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
        favoriteId: '1914',
      }
      const expected = 'http://www.cppblog.com/alice/favorite/1914.html/rss'

      expect(cppblog.feeds.getFeedUrl('favorites', { values: value })).toBe(expected)
    })

    it('should build the posts feed under a scheme passed', () => {
      const value = {
        scheme: 'https',
        username: 'alice',
      }
      const expected = 'https://www.cppblog.com/alice/rss.aspx'

      expect(cppblog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed on http without a scheme', () => {
      const value = { username: 'alice' }
      const expected = 'http://www.cppblog.com/alice/rss.aspx'

      expect(cppblog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should encode a number sign in the username', () => {
      const value = {
        scheme: 'http',
        username: 'c#dev',
      }
      const expected = 'http://www.cppblog.com/c%23dev/rss.aspx'

      expect(cppblog.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(cppblog.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the category feed without a category id', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
      }

      expect(cppblog.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })

    it('should return undefined for a dot in the username', () => {
      const value = { username: 'robots.txt' }

      expect(cppblog.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for a word in place of the category id', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
        categoryId: 'boost',
      }

      expect(cppblog.feeds.getFeedUrl('category', { values: value })).toBeUndefined()
    })

    it('should return undefined for a word in place of the favorites list id', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
        favoriteId: 'boost',
      }

      expect(cppblog.feeds.getFeedUrl('favorites', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the comments feed of a blog with its hint', () => {
      const value = {
        scheme: 'http',
        username: 'alice',
      }
      const expected: FeedEntry = {
        uri: 'http://www.cppblog.com/alice/CommentsRSS.aspx',
        hint: { key: 'cppblog:comments' },
      }

      expect(cppblog.feeds.getFeedEntry('comments', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a posts feed already on its main URL', () => {
      const value = 'http://www.cppblog.com/alice/rss.aspx'

      expect(getMainFeedUrl(value, [cppblog])).toBe(value)
    })

    it('should return undefined for a category page', () => {
      const value = 'http://www.cppblog.com/alice/category/5356.html'

      expect(getMainFeedUrl(value, [cppblog])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'http://www.cppblog.com/alice/Category/5356.html'
      const page = cppblog.pages.readUrl(value)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(cppblog.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(cppblog.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(cppblog.pages, [value, key, params], true)
      })
    })
  })
})
