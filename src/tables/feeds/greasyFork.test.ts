import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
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

describe('greasyFork', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(greasyFork, [value, expected], false)
    })

    it('should return undefined for a script listing page', () => {
      const value = 'https://greasyfork.org/en/scripts'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://greasyfork.org/en/scripts.atom?sort=updated'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another subdomain of the site', () => {
      const value = 'https://foo.greasyfork.org/en/scripts.atom?by=1'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the api host of another domain', () => {
      const value = 'https://api.example.com/en/scripts.atom?by=1'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the scripts feed without a sort', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a sort the table does not hold', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?sort=total_installs'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed without a locale in the path', () => {
      const value = 'https://api.greasyfork.org/scripts.atom?sort=updated'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed filtered by locale', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=1'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the scripts listing as JSON', () => {
      const value = 'https://api.greasyfork.org/en/scripts.json?sort=updated'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/en/scripts.atom?sort=updated'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a name in place of the user id', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=alice'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a route word in place of the locale', () => {
      const value = 'https://api.greasyfork.org/scripts/scripts.atom?sort=updated'

      expect(greasyFork.getFeedHint(value)).toBeUndefined()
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

      expect(greasyFork.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should build the scripts feed of a user on http for an http page', () => {
      const value = {
        scheme: 'http',
        domain: 'greasyfork.org',
        locale: 'en',
        userId: '1',
      }
      const expected = 'http://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'

      expect(greasyFork.getFeedUrl('user', { values: value })).toBe(expected)
    })

    it('should return undefined for the user feed of a name in place of the user id', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'en',
        userId: 'alice',
      }

      expect(greasyFork.getFeedUrl('user', { values: value })).toBeUndefined()
    })

    it('should return undefined for a route word as the locale', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'scripts',
      }

      expect(greasyFork.getFeedUrl('updated', { values: value })).toBeUndefined()
    })

    it('should build the new scripts feed', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        locale: 'en',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?sort=created'

      expect(greasyFork.getFeedUrl('new', { values: value })).toBe(expected)
    })

    it('should build the updated scripts feed on Sleazy Fork', () => {
      const value = {
        scheme: 'https',
        domain: 'sleazyfork.org',
        locale: 'zh-CN',
      }
      const expected = 'https://api.sleazyfork.org/zh-CN/scripts.atom?sort=updated'

      expect(greasyFork.getFeedUrl('updated', { values: value })).toBe(expected)
    })

    it('should build the updated scripts feed under en without a locale', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?sort=updated'

      expect(greasyFork.getFeedUrl('updated', { values: value })).toBe(expected)
    })

    it('should build the user feed of every locale under en without a locale', () => {
      const value = {
        scheme: 'https',
        domain: 'greasyfork.org',
        userId: '12345',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=12345&filter_locale=0'

      expect(greasyFork.getFeedUrl('user', { values: value })).toBe(expected)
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

      expect(greasyFork.getFeedEntry('user', { values: value })).toEqual(expected)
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
      const pageFeeds = greasyFork.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })

    it('should build the updated scripts feed on the api host of a Sleazy Fork page', () => {
      const value = 'https://sleazyfork.org/en'
      const params = { locale: 'en' }
      const expected = 'https://api.sleazyfork.org/en/scripts.atom?sort=updated'
      const pageFeeds = greasyFork.forSite(value)

      expect(pageFeeds?.getFeedUrl('updated', { values: params })).toBe(expected)
    })

    it('should build the new scripts feed under en for a page without a locale', () => {
      const value = 'https://greasyfork.org/scripts'
      const params = {}
      const expected = 'https://api.greasyfork.org/en/scripts.atom?sort=created'
      const pageFeeds = greasyFork.forSite(value)

      expect(pageFeeds?.getFeedUrl('new', { values: params })).toBe(expected)
    })

    it('should build the user feed over http for a page over http', () => {
      const value = 'http://greasyfork.org/users/1-alice'
      const params = { userId: '1' }
      const expected = 'http://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'
      const pageFeeds = greasyFork.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })

    it('should build the user feed under a locale with a region number', () => {
      const value = 'https://greasyfork.org/es-419/users/1-alice'
      const params = {
        locale: 'es-419',
        userId: '1',
      }
      const expected = 'https://api.greasyfork.org/es-419/scripts.atom?by=1&filter_locale=0'
      const pageFeeds = greasyFork.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })

    it('should build the user feed on the api host of a page on www', () => {
      const value = 'https://www.greasyfork.org/en/users/1-alice'
      const params = {
        locale: 'en',
        userId: '1',
      }
      const expected = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'
      const pageFeeds = greasyFork.forSite(value)

      expect(pageFeeds?.getFeedUrl('user', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a user feed already on its main URL', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=1&filter_locale=0'

      expect(greasyFork.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a user feed in the locale language', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?by=1'

      expect(greasyFork.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep the scheme of a user feed over http', () => {
      const value = 'http://api.greasyfork.org/en/scripts.atom?by=1'
      const expected = 'http://api.greasyfork.org/en/scripts.atom?by=1'

      expect(greasyFork.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep the updated scripts feed on Sleazy Fork', () => {
      const value = 'https://api.sleazyfork.org/zh-CN/scripts.atom?sort=updated'

      expect(greasyFork.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a feed path on the page host', () => {
      const value = 'https://greasyfork.org/en/scripts.atom?sort=updated'

      expect(greasyFork.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a user feed with a name in place of the user id', () => {
      const value = 'https://api.greasyfork.org/en/scripts.atom?filter_locale=0&by=alice'

      expect(greasyFork.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
