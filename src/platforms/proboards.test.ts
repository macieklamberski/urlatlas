import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { proboards } from './proboards.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.proboards.com/rss/public', { key: 'proboards:posts' }],
  ['https://example.freeforums.net/rss/public', { key: 'proboards:posts' }],
  ['https://example.boards.net/rss/public', { key: 'proboards:posts' }],
  ['http://example.proboards.com/rss/public', { key: 'proboards:posts' }],
]

const feedMainUrls = [
  'https://example.proboards.com/rss/public',
  'http://example.freeforums.net/rss/public',
]

const feedLeftAloneUrls = [
  'https://example.proboards.com/rss/public/',
  'https://example.boards.net/rss/public/',
  'https://example.proboards.com/thread/71771/introductions',
  'https://forum.example.com/rss/public',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.proboards.com/',
    'forum',
    { forum: 'example', domain: 'proboards.com', scheme: 'https' },
  ],
  [
    'https://example.proboards.com/board/15/general-board',
    'forum',
    { forum: 'example', domain: 'proboards.com', scheme: 'https' },
  ],
  [
    'https://example.proboards.com/thread/71771/introductions',
    'forum',
    {
      forum: 'example',
      domain: 'proboards.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.freeforums.net/',
    'forum',
    { forum: 'example', domain: 'freeforums.net', scheme: 'https' },
  ],
  [
    'https://example.boards.net/',
    'forum',
    { forum: 'example', domain: 'boards.net', scheme: 'https' },
  ],
  ['https://www.proboards.com/', 'platform', { host: 'www.proboards.com', scheme: 'https' }],
  ['https://www.freeforums.net/', 'platform', { host: 'www.freeforums.net', scheme: 'https' }],
  ['https://www.boards.net/', 'platform', { host: 'www.boards.net', scheme: 'https' }],
  [
    'https://forum.example.proboards.com/',
    'platform',
    { host: 'forum.example.proboards.com', scheme: 'https' },
  ],
  ['https://proboards.com/', 'platform', { host: 'proboards.com', scheme: 'https' }],
  [
    'http://example.freeforums.net/',
    'forum',
    { forum: 'example', domain: 'freeforums.net', scheme: 'http' },
  ],
  [
    'https://example.freeforums.net/rss/public',
    'forum',
    { forum: 'example', domain: 'freeforums.net', scheme: 'https' },
  ],
  [
    'https://example.boards.net/rss/public/',
    'forum',
    { forum: 'example', domain: 'boards.net', scheme: 'https' },
  ],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/', 'forum', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/app.js', 'forum', { scheme: 'https', host: 'example.com' }],
  ['https://forum.example.com/', 'forum', { scheme: 'https', host: 'forum.example.com' }],
  [
    'https://forum.example.com/thread/71771/introductions',
    'forum',
    { scheme: 'https', host: 'forum.example.com' },
  ],
  [
    'https://storage.proboards.com/1234/images/logo.png',
    'platform',
    { scheme: 'https', host: 'storage.proboards.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://forum.example.com/',
  'https://example.com/',
  'https://forum.example.com/thread/71771/introductions',
  'http://forum.example.com/',
  'not-a-url',
]

describe('proboards', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = proboards.feeds.readUrl(value)

      expect(proboards.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the forum home', () => {
      const value = 'https://example.proboards.com/'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a thread page', () => {
      const value = 'https://example.proboards.com/thread/71771/introductions'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path without the public segment', () => {
      const value = 'https://example.proboards.com/rss'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://proboards.com/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.proboards.com/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://m.example.boards.net/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain, which nothing in the URL names', () => {
      const value = 'https://forum.example.com/rss/public'

      expect(proboards.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the forum a board page is on', () => {
      const value = 'https://example.proboards.com/board/15/general-board'
      const expected = 'https://example.proboards.com/rss/public'
      const pageFeeds = proboards.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a forum on boards.net', () => {
      const value = 'https://example.boards.net/'
      const expected = 'https://example.boards.net/rss/public'
      const pageFeeds = proboards.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http forum', () => {
      const value = 'http://example.freeforums.net/'
      const expected = 'http://example.freeforums.net/rss/public'
      const pageFeeds = proboards.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed of a forum on a custom domain', () => {
      const value = 'https://forum.example.com/thread/71771/introductions'
      const expected = 'https://forum.example.com/rss/public'
      const pageFeeds = proboards.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(proboards.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(proboards.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = proboards.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [proboards])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [proboards])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = proboards.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = proboards.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(proboards.pages.readUrl(value)).toBeUndefined()
    })
  })
})
