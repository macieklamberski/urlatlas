import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectRead } from './cases.js'
import { xenforo } from './xenforo.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.community.forum/forums/-/index.rss', { key: 'xenforo:site' }],
  ['https://example.community.forum/f/-/index.rss', { key: 'xenforo:site' }],
  ['https://example.xenforo.cloud/forums/-/index.rss', { key: 'xenforo:site' }],
  ['https://example.xenforo-hosting.com/forums/-/index.rss', { key: 'xenforo:site' }],
  ['https://example.community.forum/forums/general.17/index.rss', { key: 'xenforo:forum' }],
  ['https://example.community.forum/f/general.17/index.rss', { key: 'xenforo:forum' }],
  ['https://example.community.forum/forums/17/index.rss', { key: 'xenforo:forum' }],
  ['https://example.community.forum/forums/news/index.rss', { key: 'xenforo:forum' }],
]

const feedUnclaimedTenantUrls = [
  'https://community.forum/forums/-/index.rss',
  'https://xenforo.cloud/forums/-/index.rss',
  'https://xenforo-hosting.com/forums/-/index.rss',
  'https://example.community.forum/',
  'https://example.community.forum/forums/general.17/',
  'https://community.forum.example.com/forums/-/index.rss',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.community.forum/',
    'board',
    { scheme: 'https', host: 'example.community.forum' },
  ],
  ['https://example.xenforo.cloud/', 'board', { scheme: 'https', host: 'example.xenforo.cloud' }],
  [
    'https://example.xenforo-hosting.com/',
    'board',
    { scheme: 'https', host: 'example.xenforo-hosting.com' },
  ],
  [
    'https://example.community.forum/forums/general.17/',
    'forum',
    { scheme: 'https', host: 'example.community.forum', forumPath: 'general.17' },
  ],
]

const feedUnclaimedUrls = [
  'https://example.com/forums/general.17/index.rss',
  'https://example.com/forums/-/index.rss',
  'https://example.com/f/-/index.rss',
  'https://example.com/forums/general.17/',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://forum.example/f/general.2/',
    'forum',
    { forumPath: 'general.2', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/community/forums/general.2/',
    'forum',
    { forumPath: 'general.2', scheme: 'https', host: 'forum.example', base: ['community'] },
  ],
  [
    'https://example.com/forums/general.17',
    'forum',
    { forumPath: 'general.17', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/forums/general.17x/', 'board', { scheme: 'https', host: 'example.com' }],
  ['https://forum.example/threads/hello.5/', 'board', { scheme: 'https', host: 'forum.example' }],
  ['https://forum.example/', 'board', { scheme: 'https', host: 'forum.example' }],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://forum.example/Forums/general.2/',
    'forum',
    { forumPath: 'general.2', scheme: 'https', host: 'forum.example' },
  ],
]

const refusedAnyHostPageValues: Array<string> = ['example://example.com/forums/news.2/']

describe('xenforo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(xenforo, [value, expected], false)
    })

    it.each(feedUnclaimedTenantUrls)('should return undefined for %s', (value) => {
      expect(xenforo.feeds.getFeedHint(value)).toBeUndefined()
    })

    it.each(feedUnclaimedUrls)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(xenforo.feeds.getFeedHint(value)).toBeUndefined()
      },
    )
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a forum on the default route', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        route: 'forums',
        forumPath: 'general.17',
      }
      const expected = 'https://example.com/forums/general.17/index.rss'

      expect(xenforo.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum on the f route', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        route: 'f',
        forumPath: 'general.17',
      }
      const expected = 'https://example.com/f/general.17/index.rss'

      expect(xenforo.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under the sub-path the board is mounted under', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        route: 'forums',
        forumPath: 'general.2',
      }
      const expected = 'https://example.com/community/forums/general.2/index.rss'

      expect(xenforo.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum from a forum page', () => {
      const value = 'https://example.com/forums/general.17/'
      const params = {
        route: 'forums',
        forumPath: 'general.17',
      }
      const expected = 'https://example.com/forums/general.17/index.rss'
      const pageFeeds = xenforo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
        route: 'forums',
        forumPath: 'general.17',
      }
      const expected = 'http://example.com/forums/general.17/index.rss'

      expect(xenforo.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the site feed on the route given', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        route: 'f',
      }
      const expected = 'https://example.com/f/-/index.rss'

      expect(xenforo.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the site feed on the default route without a route', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/forums/-/index.rss'

      expect(xenforo.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the site feed from a thread page', () => {
      const value = 'https://example.com/threads/a-thread.123/'
      const expected = 'https://example.com/forums/-/index.rss'
      const pageFeeds = xenforo.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the forum feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        route: 'f',
        forumPath: 'general.17',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/f/general.17/index.rss',
        hint: { key: 'xenforo:forum' },
      }

      expect(xenforo.feeds.getFeedEntry('forum', { values: value })).toEqual(expected)
    })

    it('should return the site feed on the route of a forum page', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        route: 'forums',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/community/forums/-/index.rss',
        hint: { key: 'xenforo:site' },
      }

      expect(xenforo.feeds.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the site feed on both routes without a route', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/forums/-/index.rss', 'https://example.com/f/-/index.rss'],
        hint: { key: 'xenforo:site' },
      }

      expect(xenforo.feeds.getFeedSpellings('site', { values: value })).toEqual(expected)
    })

    it('should return the site feed on both routes under a sub-path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/community/forums/-/index.rss',
          'https://example.com/community/f/-/index.rss',
        ],
        hint: { key: 'xenforo:site' },
      }

      expect(xenforo.feeds.getFeedSpellings('site', { values: value })).toEqual(expected)
    })

    it('should return the site feed on the one route given', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        route: 'f',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/f/-/index.rss',
        hint: { key: 'xenforo:site' },
      }

      expect(xenforo.feeds.getFeedSpellings('site', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep the board feed of a hosted board, already a main URL', () => {
      const value = 'https://example.community.forum/forums/-/index.rss'

      expect(getMainFeedUrl(value, [xenforo])).toBe(value)
    })

    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/f/-/index.rss'

      expect(getMainFeedUrl(value, [xenforo])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(xenforo.pages, [value, key, params], false)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(xenforo.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
      const options = { isAnyHost: true }

      expect(xenforo.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Forums/general.17'
      const options = { isAnyHost: true }
      const page = xenforo.pages.readUrl(value, options)

      expect(page?.key).toBe('forum')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          expectRead(xenforo.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
