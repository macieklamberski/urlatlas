import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { mobilizon } from './mobilizon.js'

const pageCases: Array<PageCase> = [
  [
    'https://mobilizon.fr/@framasoft',
    'group',
    { group: 'framasoft', root: 'https://mobilizon.fr' },
  ],
  [
    'https://mobilizon.fr/@framasoft/events',
    'group',
    { group: 'framasoft', tail: 'events', root: 'https://mobilizon.fr' },
  ],
  ['https://mobilizon.fr/search', 'instance', { tail: 'search', root: 'https://mobilizon.fr' }],
  ['https://mobilizon.fr/', 'instance', { root: 'https://mobilizon.fr' }],
  ['http://mobilizon.fr/@framasoft', 'group', { group: 'framasoft', root: 'http://mobilizon.fr' }],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('mobilizon', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a group feed on an instance, which nothing in the URL names', () => {
      const value = 'https://example.org/@group/feed/atom'

      expect(mobilizon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the instance feed', () => {
      const value = 'https://example.org/feed/instance/atom'

      expect(mobilizon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://example.org/@group'

      expect(mobilizon.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the group feed on the instance of a group page', () => {
      const value = 'https://example.org/@group/events'
      const params = { group: 'group' }
      const expected = 'https://example.org/@group/feed/atom'
      const pageFeeds = mobilizon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('group', params)).toBe(expected)
    })

    it('should build the instance feed on the instance of a group page', () => {
      const value = 'https://example.org/@group/events'
      const expected = 'https://example.org/feed/instance/atom'
      const pageFeeds = mobilizon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('instance')).toBe(expected)
    })

    it('should keep the scheme of an http instance', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/feed/instance/atom'
      const pageFeeds = mobilizon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('instance')).toBe(expected)
    })

    it('should keep the port of an instance', () => {
      const value = 'https://example.org:8443/search'
      const expected = 'https://example.org:8443/feed/instance/atom'
      const pageFeeds = mobilizon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('instance')).toBe(expected)
    })

    it('should encode a space and a slash in the group name', () => {
      const value = 'https://example.org/@group/events'
      const params = { group: 'my group/x' }
      const expected = 'https://example.org/@my%20group%2Fx/feed/atom'
      const pageFeeds = mobilizon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('group', params)).toBe(expected)
    })

    it('should return undefined for the group feed without a group', () => {
      const value = 'https://example.org/@group/events'
      const params = {}
      const pageFeeds = mobilizon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('group', params)).toBeUndefined()
    })

    it('should return undefined for the instance feed without a page', () => {
      expect(mobilizon.feeds.getFeedUrl('instance')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(mobilizon.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a group feed on an instance', () => {
      const value = 'http://example.org/@group/feed/atom'

      expect(getMainFeedUrl(value, [mobilizon])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { root: new URL(value).origin }
      const page: UrlMatch<string, UrlRow> | undefined = mobilizon.pages.read(value, options)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { root: URL.canParse(value) ? new URL(value).origin : '' }

      expect(mobilizon.pages.read(value, options)).toBeUndefined()
    })
  })
})
