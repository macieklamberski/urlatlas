import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { mybb } from './mybb.js'

const feedValues: Array<string> = [
  'https://example.com/community/syndication.php',
  'https://example.com/community/syndication.php?type=atom1.0',
  'https://example.com/community/syndication.php?fid=12',
  'https://example.com/community/syndication.php?type=atom1.0&fid=12',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/community/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  ['https://example.com/', 'board', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/community/forumdisplay.php?fid=12',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/forumdisplay.php?fid=news',
    'board',
    { script: 'forumdisplay.php', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/forum-12.html',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/forum-12-page-2.html',
    'forum',
    { forumId: '12', page: '2', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/showthread.php?tid=345',
    'thread',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/thread-345.html',
    'thread',
    { threadId: '345', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/thread-345-page-2.html',
    'thread',
    {
      threadId: '345',
      route: 'page',
      page: '2',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
  [
    'https://example.com/community/thread-345-lastpost.html',
    'board',
    {
      script: 'thread-345-lastpost.html',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/community/Forum-12.html',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('mybb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(mybb.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum page', () => {
      const value = 'https://example.com/community/forumdisplay.php?fid=12'

      expect(mybb.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS threads feed under a board URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }
      const expected = 'https://example.com/community/syndication.php'

      expect(mybb.feeds.getFeedUrl('threads', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom threads feed under a board URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }
      const expected = 'https://example.com/community/syndication.php?type=atom1.0'

      expect(mybb.feeds.getFeedUrl('threads', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?fid=12'

      expect(mybb.feeds.getFeedUrl('forum', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?type=atom1.0&fid=12'

      expect(mybb.feeds.getFeedUrl('forum', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should drop the trailing slash of a board URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }
      const expected = 'https://example.com/community/syndication.php'

      expect(mybb.feeds.getFeedUrl('threads', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should encode an ampersand in a forum id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '1&2',
      }
      const expected = 'https://example.com/community/syndication.php?fid=1%262'

      expect(mybb.feeds.getFeedUrl('forum', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the forum feed without a forum id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }

      expect(mybb.feeds.getFeedUrl('forum', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the forum feed without a board URL', () => {
      const value = { forumId: '12' }

      expect(mybb.feeds.getFeedUrl('forum', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the threads feed without a board URL', () => {
      const value = {}

      expect(mybb.feeds.getFeedUrl('threads', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a forum with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/community/syndication.php?type=atom1.0&fid=12',
        hint: { key: 'mybb:forum', format: 'atom' },
      }

      expect(mybb.feeds.getFeedEntry('forum', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the threads feed at the origin of a page', () => {
      const value = 'https://example.org/index.php'
      const params = {}
      const expected = 'https://example.org/syndication.php'
      const pageFeeds = mybb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('threads', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/index.php'
      const params = { forumId: '12' }
      const expected = 'http://example.org/syndication.php?type=atom1.0&fid=12'
      const pageFeeds = mybb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build under the board URL given over the origin of the page', () => {
      const value = 'https://example.com/community/forumdisplay.php?fid=12'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?fid=12'
      const pageFeeds = mybb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(mybb.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a forum feed over http', () => {
      const value = 'http://example.com/community/syndication.php?fid=12'

      expect(getMainFeedUrl(value, [mybb])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = mybb.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(mybb.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/community/Forumdisplay.php?fid=12'
      const options = { isAnyHost: true }
      const page = mybb.pages.readUrl(value, options)

      expect(page?.key).toBe('forum')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const options = { isAnyHost: true }
        const page: UrlMatch<string, UrlRow> | undefined = mybb.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
