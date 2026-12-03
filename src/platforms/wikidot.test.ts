import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { wikidot } from './wikidot.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.wikidot.com/feed/site-changes.xml', { key: 'wikidot:site-changes' }],
  ['https://alice.wikidot.com/feed/forum/threads.xml', { key: 'wikidot:forum-threads' }],
  ['https://alice.wikidot.com/feed/forum/posts.xml', { key: 'wikidot:forum-posts' }],
  ['http://alice.wikidot.com/feed/forum/posts.xml', { key: 'wikidot:forum-posts' }],
  ['https://alice.wikidot.com/feed/forum/t-12345.xml', { key: 'wikidot:forum-thread' }],
  ['http://alice.wikidot.com/feed/forum/t-12345.xml', { key: 'wikidot:forum-thread' }],
  ['https://alice.wikidot.com/feed/forum/ct-678.xml', { key: 'wikidot:forum-category-threads' }],
  ['https://alice.wikidot.com/feed/forum/cp-678.xml', { key: 'wikidot:forum-category-posts' }],
  ['https://alice.wikidot.com/feed/page/comments-1234567.xml', { key: 'wikidot:page-comments' }],
  ['http://alice.wikidot.com/feed/page/comments-1234567.xml', { key: 'wikidot:page-comments' }],
  ['https://alice.wikidot.com/feed/front/en:start/news.xml', { key: 'wikidot:front-forum' }],
  ['http://alice.wikidot.com/feed/front/start/news.xml', { key: 'wikidot:front-forum' }],
  [
    'https://alice.wikidot.com/feed/pages/pagename/blog:_start/category/blog/limit/10/t/My+Blog',
    { key: 'wikidot:pages' },
  ],
  ['http://alice.wikidot.com/feed/pages/tags/example/t/Example+Tag', { key: 'wikidot:pages' }],
]

const feedMainUrls = [
  'https://alice.wikidot.com/feed/site-changes.xml',
  'http://alice.wikidot.com/feed/site-changes.xml',
  'http://alice.wikidot.com/feed/forum/t-12345.xml',
  'http://alice.wikidot.com/feed/pages/tags/example/t/Example%2BTag',
]

const feedCustomDomainCases = [
  'https://example.com/feed/site-changes.xml',
  'https://example.com/feed/forum/t-12345.xml',
  'https://example.com/feed/forum/ct-678.xml',
  'https://example.com/feed/forum/cp-678.xml',
  'https://example.com/feed/page/comments-1234567.xml',
  'https://example.com/feed/front/en:start/news.xml',
  'https://example.com/feed/pages/pagename/blog:_start/category/blog/limit/10/t/My+Blog',
  'http://example.com/feed/pages/tags/example/t/Example+Tag',
]

const feedUnchangedCases = ['https://example.com/feed/site-changes.xml']

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/t-12345/a-title',
    'thread',
    { threadId: '12345', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/c-678/general',
    'category',
    { categoryId: '678', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/forum:start', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.wikidot.com/page', 'site', { scheme: 'https', host: 'example.wikidot.com' }],
  ['https://example.com/page', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://alice.wikidot.com/page', 'site', { scheme: 'https', host: 'alice.wikidot.com' }],
  ['http://alice.wikidot.com/page', 'site', { scheme: 'http', host: 'alice.wikidot.com' }],
  [
    'https://alice.wikidot.com/forum/t-12345/a-title',
    'thread',
    { threadId: '12345', scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/site-changes.xml',
    'site',
    { scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/page/comments-1234567.xml',
    'site',
    { scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/front/en:start/news.xml',
    'site',
    { scheme: 'https', host: 'alice.wikidot.com' },
  ],
  [
    'https://alice.wikidot.com/feed/pages/pagename/blog:_start/category/blog/limit/10/t/My+Blog',
    'site',
    {
      scheme: 'https',
      host: 'alice.wikidot.com',
    },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('wikidot', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = wikidot.feeds.readUrl(value)

      expect(wikidot.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedCustomDomainCases)('should return undefined for %s on a custom domain', (value) => {
      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page', () => {
      const value = 'https://alice.wikidot.com/page'

      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum thread page', () => {
      const value = 'https://alice.wikidot.com/forum/t-12345/a-title'

      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host', () => {
      const value = 'https://www.wikidot.com/feed/site-changes.xml'

      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a ListPages feed on the www host', () => {
      const value = 'https://www.wikidot.com/feed/pages/category/blog/t/Blog'

      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://wikidot.com/feed/site-changes.xml'

      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://forum.alice.wikidot.com/feed/forum/posts.xml'

      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a ListPages feed without arguments', () => {
      const value = 'https://alice.wikidot.com/feed/pages'

      expect(wikidot.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site changes feed of a site on wikidot.com', () => {
      const value = 'https://alice.wikidot.com/page'
      const expected = 'https://alice.wikidot.com/feed/site-changes.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site-changes')).toBe(expected)
    })

    it('should build the forum threads feed of a site on wikidot.com', () => {
      const value = 'https://alice.wikidot.com/page'
      const expected = 'https://alice.wikidot.com/feed/forum/threads.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum-threads')).toBe(expected)
    })

    it('should build the forum posts feed of a site on wikidot.com', () => {
      const value = 'https://alice.wikidot.com/page'
      const expected = 'https://alice.wikidot.com/feed/forum/posts.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum-posts')).toBe(expected)
    })

    it('should keep the http scheme of a site on wikidot.com', () => {
      const value = 'http://alice.wikidot.com/page'
      const expected = 'http://alice.wikidot.com/feed/site-changes.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site-changes')).toBe(expected)
    })

    it('should build the site changes feed of a site on a custom domain', () => {
      const value = 'https://example.com/page'
      const expected = 'https://example.com/feed/site-changes.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site-changes')).toBe(expected)
    })

    it('should build the feed of a forum thread', () => {
      const value = 'https://alice.wikidot.com/forum/t-12345/a-title'
      const params = { threadId: '12345' }
      const expected = 'https://alice.wikidot.com/feed/forum/t-12345.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum-thread', { values: params })).toBe(expected)
    })

    it('should return undefined for the forum thread feed without a thread id', () => {
      const value = 'https://alice.wikidot.com/page'
      const params = {}
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum-thread', { values: params })).toBeUndefined()
    })

    it('should build the threads feed of a forum category', () => {
      const value = 'https://example.com/forum/c-678/general'
      const params = { categoryId: '678' }
      const expected = 'https://example.com/feed/forum/ct-678.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum-category-threads', { values: params })).toBe(expected)
    })

    it('should build the posts feed of a forum category', () => {
      const value = 'https://example.com/forum/c-678/general'
      const params = { categoryId: '678' }
      const expected = 'https://example.com/feed/forum/cp-678.xml'
      const pageFeeds = wikidot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum-category-posts', { values: params })).toBe(expected)
    })

    it('should return undefined without a page', () => {
      const value = {}

      expect(wikidot.feeds.getFeedUrl('site-changes', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = wikidot.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [wikidot])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedCases)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [wikidot])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = wikidot.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(wikidot.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://example.com/Forum/t-12345/a-title'
      const options = { isAnyHost: true }
      const page = wikidot.pages.readUrl(value, options)

      expect(page?.key).toBe('thread')
      expect(page?.isLenientMatch).toBe(true)
      expect(page?.values).toEqual({ threadId: '12345', scheme: 'https', host: 'example.com' })
    })
  })
})
