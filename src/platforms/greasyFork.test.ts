import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectRead } from './cases.js'
import { greasyFork } from './greasyFork.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0', { key: 'greasy-fork:user' }],
  ['https://api.greasyfork.org/en/scripts.atom?filter_locale=0&by=1', { key: 'greasy-fork:user' }],
  ['https://api.greasyfork.org/en/scripts.atom?by=1', { key: 'greasy-fork:user' }],
  ['http://api.greasyfork.org/en/scripts.atom?by=1', { key: 'greasy-fork:user' }],
  ['https://api.sleazyfork.org/en/scripts.atom?by=1&filter_locale=0', { key: 'greasy-fork:user' }],
  ['https://api.greasyfork.org/en/scripts.atom?sort=created', { key: 'greasy-fork:new' }],
  ['https://api.greasyfork.org/en/scripts.atom?sort=updated', { key: 'greasy-fork:updated' }],
  ['https://api.sleazyfork.org/zh-CN/scripts.atom?sort=updated', { key: 'greasy-fork:updated' }],
]

const pageCases: Array<PageCase> = [
  [
    'https://greasyfork.org/en/users/1-jasonbarnabe',
    'user',
    { scheme: 'https', host: 'greasyfork.org', locale: 'en', userId: '1', name: 'jasonbarnabe' },
  ],
  [
    'https://greasyfork.org/zh-CN/users/1076667-schimon',
    'user',
    {
      scheme: 'https',
      host: 'greasyfork.org',
      locale: 'zh-CN',
      userId: '1076667',
      name: 'schimon',
    },
  ],
  [
    'https://greasyfork.org/en/users/1',
    'user',
    { scheme: 'https', host: 'greasyfork.org', locale: 'en', userId: '1' },
  ],
  [
    'https://sleazyfork.org/users/989635-canaan-hs',
    'user',
    { scheme: 'https', host: 'sleazyfork.org', userId: '989635', name: 'canaan-hs' },
  ],
  [
    'https://greasyfork.org/en/scripts/6261-rss-atom-feed-subscribe-button-generator/feedback',
    'script',
    {
      scheme: 'https',
      host: 'greasyfork.org',
      locale: 'en',
      scriptId: '6261',
      slug: 'rss-atom-feed-subscribe-button-generator',
    },
  ],
  [
    'https://greasyfork.org/scripts/6261',
    'script',
    { scheme: 'https', host: 'greasyfork.org', scriptId: '6261' },
  ],
  [
    'https://greasyfork.org/en/users/sign_in',
    'home',
    { scheme: 'https', host: 'greasyfork.org', locale: 'en' },
  ],
  [
    'https://greasyfork.org/de/scripts?sort=updated',
    'home',
    { scheme: 'https', host: 'greasyfork.org', locale: 'de' },
  ],
  ['https://greasyfork.org/', 'home', { scheme: 'https', host: 'greasyfork.org' }],
  [
    'https://greasyfork.org/es-419/users/1-jasonbarnabe',
    'user',
    {
      scheme: 'https',
      host: 'greasyfork.org',
      locale: 'es-419',
      userId: '1',
      name: 'jasonbarnabe',
    },
  ],
  [
    'http://greasyfork.org/users/1-jasonbarnabe',
    'user',
    { scheme: 'http', host: 'greasyfork.org', userId: '1', name: 'jasonbarnabe' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://greasyfork.org/en/Users/1-jasonbarnabe',
    'user',
    { host: 'greasyfork.org', locale: 'en', userId: '1', name: 'jasonbarnabe', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/en/users/1-jasonbarnabe',
  'https://api.greasyfork.org/en/scripts.atom?by=1',
  'not-a-url',
]

describe('greasyFork', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(greasyFork, [value, expected], false)
    })

    it('should return undefined for a script listing page', () => {
      const value = 'https://greasyfork.org/en/scripts'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://greasyfork.org/en/scripts.atom?sort=updated'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain of the site', () => {
      const value = 'https://foo.greasyfork.org/en/scripts.atom?by=1'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the api host of another domain', () => {
      const value = 'https://api.example.com/en/scripts.atom?by=1'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the scripts feed without a sort', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a sort the table does not hold', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?sort=total_installs'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed without a locale in the path', () => {
      const value = 'https://api.greasyfork.org/scripts.atom?sort=updated'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed filtered by locale', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=1'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the scripts listing as JSON', () => {
      const value = 'https://api.greasyfork.org/en/scripts.json?sort=updated'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/en/scripts.atom?sort=updated'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a name in place of the user id', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=alice'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a route word in place of the locale', () => {
      const value = 'https://api.greasyfork.org/scripts/scripts.atom?sort=updated'

      expect(greasyFork.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the scripts feed of a user in every language', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'en',
        userId: '1',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'

      expect(greasyFork.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the scripts feed of a user on https for an http page', () => {
      const value = {
        scheme: 'http',
        domain: 'greasyfork.org',
        locale: 'en',
        userId: '1',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'

      expect(greasyFork.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should return undefined for the user feed without a user id', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'en',
      }

      expect(greasyFork.feeds.getFeedUrl('user', { values: value })).toBeUndefined()
    })

    it('should return undefined for the user feed of a name in place of the user id', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'en',
        userId: 'alice',
      }

      expect(greasyFork.feeds.getFeedUrl('user', { values: value })).toBeUndefined()
    })

    it('should return undefined for a route word as the locale', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'scripts',
      }

      expect(greasyFork.feeds.getFeedUrl('updated', { values: value })).toBeUndefined()
    })

    it('should build the new scripts feed', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'en',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?sort=created'

      expect(greasyFork.feeds.getFeedUrl('new', { values: value })).toBe(expected)
    })

    it('should build the updated scripts feed on Sleazy Fork', () => {
      const value = {
        scheme: 'https',
        domain: 'sleazyfork.org',
        locale: 'zh-CN',
      }
      const expected = 'https://api.sleazyfork.org/zh-CN/scripts.atom?sort=updated'

      expect(greasyFork.feeds.getFeedUrl('updated', { values: value })).toBe(expected)
    })

    it('should build the updated scripts feed under en without a locale', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?sort=updated'

      expect(greasyFork.feeds.getFeedUrl('updated', { values: value })).toBe(expected)
    })

    it('should build the user feed of every locale under en without a locale', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        userId: '12345',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=12345&filter_locale=0'

      expect(greasyFork.feeds.getFeedUrl('user', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the scripts feed of a user with its hint', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'en',
        userId: '1',
      }
      const expected: FeedEntry = {
        uri: 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0',
        hint: { key: 'greasy-fork:user' },
      }

      expect(greasyFork.feeds.getFeedEntry('user', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the user feed on the api host of a user page', () => {
      const value = 'https://greasyfork.org/en/users/1-alice'
      const params = {
        locale: 'en',
        userId: '1',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'
      const pageFeeds = greasyFork.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })

    it('should build the updated scripts feed on the api host of a Sleazy Fork page', () => {
      const value = 'https://sleazyfork.org/en'
      const params = { locale: 'en' }
      const expected = 'https://api.sleazyfork.org/en/scripts.atom?sort=updated'
      const pageFeeds = greasyFork.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('updated', { values: params })).toBe(expected)
    })

    it('should build the new scripts feed under en for a page without a locale', () => {
      const value = 'https://greasyfork.org/scripts'
      const params = {}
      const expected = 'https://api.greasyfork.org/en/scripts.atom?sort=created'
      const pageFeeds = greasyFork.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('new', { values: params })).toBe(expected)
    })

    it('should build the user feed over https for a page over http', () => {
      const value = 'http://greasyfork.org/users/1-alice'
      const params = { userId: '1' }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'
      const pageFeeds = greasyFork.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })

    it('should build the user feed under a locale with a region number', () => {
      const value = 'https://greasyfork.org/es-419/users/1-alice'
      const params = {
        locale: 'es-419',
        userId: '1',
      }
      const expected = 'https://api.greasyfork.org/es-419/scripts.atom?by=1&filter_locale=0'
      const pageFeeds = greasyFork.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })

    it('should build the user feed on the api host of a page on www', () => {
      const value = 'https://www.greasyfork.org/en/users/1-alice'
      const params = {
        locale: 'en',
        userId: '1',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'
      const pageFeeds = greasyFork.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a user feed with its parameters in another order as its main URL', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?filter_locale=0&by=1'
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'

      expect(getMainFeedUrl(value, [greasyFork])).toBe(expected)
    })

    it('should keep a user feed already on its main URL', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'

      expect(getMainFeedUrl(value, [greasyFork])).toBe(value)
    })

    it('should keep a user feed in the locale language', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=1'

      expect(getMainFeedUrl(value, [greasyFork])).toBe(value)
    })

    it('should write a user feed over http on https', () => {
      const value = 'http://api.greasyfork.org/en/scripts.atom?by=1'
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1'

      expect(getMainFeedUrl(value, [greasyFork])).toBe(expected)
    })

    it('should keep the updated scripts feed on Sleazy Fork', () => {
      const value = 'https://api.sleazyfork.org/zh-CN/scripts.atom?sort=updated'

      expect(getMainFeedUrl(value, [greasyFork])).toBe(value)
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://greasyfork.org/en/scripts.atom?sort=updated'

      expect(getMainFeedUrl(value, [greasyFork])).toBeUndefined()
    })

    it('should return undefined for a user feed with a name in place of the user id', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?filter_locale=0&by=alice'

      expect(getMainFeedUrl(value, [greasyFork])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(greasyFork.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(greasyFork.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://greasyfork.org/en/Users/1-jasonbarnabe'
      const page = greasyFork.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(greasyFork.pages, [value, key, params], true)
      })
    })
  })
})
