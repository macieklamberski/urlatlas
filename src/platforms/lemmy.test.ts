import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry, FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { lemmy } from './lemmy.js'

const feedValues: Array<string> = [
  'https://example.com/feeds/c/technology.xml',
  'https://example.com/feeds/c/technology.xml?sort=Hot',
  'https://example.com/feeds/u/alice.xml?sort=New&limit=20',
  'https://example.com/feeds/all.xml',
  'https://example.com/feeds/local.xml?limit=10',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/c/technology?sort=TopDay&limit=20',
    'community',
    { scheme: 'https', host: 'example.com', community: 'technology', sort: 'TopDay', limit: '20' },
  ],
  [
    'https://example.com/c/technology@example.org',
    'community',
    { scheme: 'https', host: 'example.com', community: 'technology@example.org' },
  ],
  [
    'https://example.com/u/alice/',
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice' },
  ],
  [
    'https://example.com/u/alice?sort=New',
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice', sort: 'New' },
  ],
  ['https://example.com/?sort=Hot', 'home', { scheme: 'https', host: 'example.com', sort: 'Hot' }],
  ['https://example.com/post/123', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/c', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/feeds/c/programming.xml',
    'community',
    { scheme: 'https', host: 'example.com', community: 'programming' },
  ],
  [
    'https://example.com/feeds/c/programming.xml?sort=TopWeek',
    'community',
    { scheme: 'https', host: 'example.com', community: 'programming', sort: 'TopWeek' },
  ],
  [
    'https://example.com/feeds/u/alice.xml',
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/c/technology', 'not-a-url']

describe('lemmy', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(lemmy.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build a sort in the letter case Lemmy accepts', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        sort: 'topweek',
      }
      const expected = 'https://example.com/feeds/all.xml?sort=TopWeek'

      expect(lemmy.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should leave out a word that is no sort', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        community: 'technology',
        sort: 'best',
      }
      const expected = 'https://example.com/feeds/c/technology.xml'

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should build the feed of a community with a sort and a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        community: 'technology',
        sort: 'Hot',
        limit: '20',
      }
      const expected = 'https://example.com/feeds/c/technology.xml?sort=Hot&limit=20'

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should build the feed of a community with a sort', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        community: 'technology',
        sort: 'Hot',
      }
      const expected = 'https://example.com/feeds/c/technology.xml?sort=Hot'

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should build the feed of a community with a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        community: 'technology',
        limit: '20',
      }
      const expected = 'https://example.com/feeds/c/technology.xml?limit=20'

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should build the feed of a community', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        community: 'technology',
      }
      const expected = 'https://example.com/feeds/c/technology.xml'

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should write the at sign of a community on another instance as is', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        community: 'technology@example.org',
      }
      const expected = 'https://example.com/feeds/c/technology@example.org.xml'

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should return undefined for the community feed without a community', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        sort: 'Hot',
      }

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBeUndefined()
    })

    it('should return undefined for the community feed without a host', () => {
      const value = { community: 'technology' }

      expect(lemmy.feeds.getFeedUrl('community', { values: value })).toBeUndefined()
    })

    it('should build the feed of a user with a sort and a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
        sort: 'New',
        limit: '20',
      }
      const expected = 'https://example.com/feeds/u/alice.xml?sort=New&limit=20'

      expect(lemmy.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the feed of a user with a sort', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
        sort: 'New',
      }
      const expected = 'https://example.com/feeds/u/alice.xml?sort=New'

      expect(lemmy.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the feed of a user with a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
        limit: '20',
      }
      const expected = 'https://example.com/feeds/u/alice.xml?limit=20'

      expect(lemmy.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice',
      }
      const expected = 'https://example.com/feeds/u/alice.xml'

      expect(lemmy.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should write the at sign of a user on another instance as is', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'alice@example.org',
      }
      const expected = 'https://example.com/feeds/u/alice@example.org.xml'

      expect(lemmy.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should return undefined for the user feed without a username', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(lemmy.feeds.getFeedUrl('user', { values: value })).toBeUndefined()
    })

    it('should build the all feed with a sort and a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        sort: 'TopDay',
        limit: '50',
      }
      const expected = 'https://example.com/feeds/all.xml?sort=TopDay&limit=50'

      expect(lemmy.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the all feed with a sort', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        sort: 'TopDay',
      }
      const expected = 'https://example.com/feeds/all.xml?sort=TopDay'

      expect(lemmy.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the all feed with a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        limit: '50',
      }
      const expected = 'https://example.com/feeds/all.xml?limit=50'

      expect(lemmy.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should build the all feed of an instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feeds/all.xml'

      expect(lemmy.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should keep the http scheme and the path of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['lemmy'],
      }
      const expected = 'http://example.org/lemmy/feeds/all.xml'

      expect(lemmy.feeds.getFeedUrl('all', { values: value })).toBe(expected)
    })

    it('should return undefined for the all feed without a host', () => {
      const value = {}

      expect(lemmy.feeds.getFeedUrl('all', { values: value })).toBeUndefined()
    })

    it('should build the local feed with a sort and a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        sort: 'TopDay',
        limit: '50',
      }
      const expected = 'https://example.com/feeds/local.xml?sort=TopDay&limit=50'

      expect(lemmy.feeds.getFeedUrl('local', { values: value })).toBe(expected)
    })

    it('should build the local feed with a sort', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        sort: 'TopDay',
      }
      const expected = 'https://example.com/feeds/local.xml?sort=TopDay'

      expect(lemmy.feeds.getFeedUrl('local', { values: value })).toBe(expected)
    })

    it('should build the local feed with a limit', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        limit: '50',
      }
      const expected = 'https://example.com/feeds/local.xml?limit=50'

      expect(lemmy.feeds.getFeedUrl('local', { values: value })).toBe(expected)
    })

    it('should build the local feed of an instance', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feeds/local.xml'

      expect(lemmy.feeds.getFeedUrl('local', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a community with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        community: 'technology',
        sort: 'Hot',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feeds/c/technology.xml?sort=Hot',
        hint: { key: 'lemmy:community' },
      }

      expect(lemmy.feeds.getFeedEntry('community', { values: value })).toEqual(expected)
    })

    it('should return the local feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feeds/local.xml',
        hint: { key: 'lemmy:local' },
      }

      expect(lemmy.feeds.getFeedEntry('local', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the community feed at the origin of a page', () => {
      const value = 'https://example.com/c/technology?sort=Hot'
      const params = {
        community: 'technology',
        sort: 'Hot',
        limit: undefined,
      }
      const expected = 'https://example.com/feeds/c/technology.xml?sort=Hot'
      const pageFeeds = lemmy.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('community', { values: params })).toBe(expected)
    })

    it('should build the user feed at the origin of a page', () => {
      const value = 'https://example.com/u/alice'
      const params = { username: 'alice' }
      const expected = 'https://example.com/feeds/u/alice.xml'
      const pageFeeds = lemmy.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })

    it('should build the all feed at the origin of a page without a sort or a limit', () => {
      const value = 'https://example.com/c/technology'
      const params = {
        sort: undefined,
        limit: undefined,
      }
      const expected = 'https://example.com/feeds/all.xml'
      const pageFeeds = lemmy.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('all', { values: params })).toBe(expected)
    })

    it('should build the local feed at the origin of a page with a sort and a limit', () => {
      const value = 'https://example.com/?sort=New&limit=10'
      const params = {
        sort: 'New',
        limit: '10',
      }
      const expected = 'https://example.com/feeds/local.xml?sort=New&limit=10'
      const pageFeeds = lemmy.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('local', { values: params })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/feeds/all.xml'
      const pageFeeds = lemmy.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('all')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for the all feed over http', () => {
      const value = 'http://example.com/feeds/all.xml'

      expect(getMainFeedUrl(value, [lemmy])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/C/programming'
      const options = { base: [] }
      const page = lemmy.pages.readUrl(value, options)

      expect(page?.key).toBe('community')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = lemmy.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(lemmy.pages.readUrl(value)).toBeUndefined()
      },
    )
  })

  describe('favicons', () => {
    it('should build the API URL of a community on its instance', () => {
      const value = { community: 'asklemmy' }
      const expected: FaviconEntry = {
        uri: 'https://lemmy.ml/api/v3/community?name=asklemmy',
        key: 'api',
        pointers: ['/community_view/community/icon'],
      }
      const site = lemmy.favicons.forSite('https://lemmy.ml/c/asklemmy')

      expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
    })

    it('should build the API URL of a user on its instance', () => {
      const value = { username: 'nutomic' }
      const expected: FaviconEntry = {
        uri: 'https://lemmy.ml/api/v3/user?username=nutomic&limit=1',
        key: 'api',
        pointers: ['/person_view/person/avatar'],
      }
      const site = lemmy.favicons.forSite('https://lemmy.ml/u/nutomic')

      expect(site?.getFaviconEntry('api', { values: value })).toEqual(expected)
    })
  })
})
