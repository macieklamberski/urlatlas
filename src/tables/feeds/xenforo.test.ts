import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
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

const feedUnclaimedUrls = [
  'https://example.com/forums/general.17/index.rss',
  'https://example.com/forums/-/index.rss',
  'https://example.com/f/-/index.rss',
  'https://example.com/forums/general.17/',
]

describe('xenforo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(xenforo, [value, expected], false)
    })

    it.each(feedUnclaimedTenantUrls)('should return undefined for %s', (value) => {
      expect(xenforo.getFeedHint(value)).toBeUndefined()
    })

    it.each(feedUnclaimedUrls)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(xenforo.getFeedHint(value)).toBeUndefined()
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

      expect(xenforo.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum on the f route', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        route: 'f',
        forumPath: 'general.17',
      }
      const expected = 'https://example.com/f/general.17/index.rss'

      expect(xenforo.getFeedUrl('forum', { values: value })).toBe(expected)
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

      expect(xenforo.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum from a forum page', () => {
      const value = 'https://example.com/forums/general.17/'
      const params = {
        route: 'forums',
        forumPath: 'general.17',
      }
      const expected = 'https://example.com/forums/general.17/index.rss'
      const pageFeeds = xenforo.forSite(value)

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

      expect(xenforo.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the site feed on the route given', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        route: 'f',
      }
      const expected = 'https://example.com/f/-/index.rss'

      expect(xenforo.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the site feed on the default route without a route', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/forums/-/index.rss'

      expect(xenforo.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the site feed from a thread page', () => {
      const value = 'https://example.com/threads/a-thread.123/'
      const expected = 'https://example.com/forums/-/index.rss'
      const pageFeeds = xenforo.forSite(value)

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

      expect(xenforo.getFeedEntry('forum', { values: value })).toEqual(expected)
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

      expect(xenforo.getFeedEntry('site', { values: value })).toEqual(expected)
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

      expect(xenforo.getFeedSpellings('site', { values: value })).toEqual(expected)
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

      expect(xenforo.getFeedSpellings('site', { values: value })).toEqual(expected)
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

      expect(xenforo.getFeedSpellings('site', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep the board feed of a hosted board, already a main URL', () => {
      const value = 'https://example.community.forum/forums/-/index.rss'

      expect(xenforo.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/f/-/index.rss'

      expect(xenforo.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
