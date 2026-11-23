import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { dspace } from './dspace.js'

const feedValues: Array<string> = [
  'https://example.com/server/opensearch/search?format=atom&query=*',
  'https://example.com/server/opensearch/search?format=rss&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.org/collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789',
    'collection',
    { uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', root: 'https://example.org' },
  ],
  [
    'https://example.org/communities/0a1b2c3d-4e5f-6789-abcd-ef0123456789/search',
    'community',
    { uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', tail: 'search', root: 'https://example.org' },
  ],
  [
    'https://example.org/repo/collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789',
    'collection',
    { uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', root: 'https://example.org/repo' },
  ],
  [
    'https://example.org/collections/not_hex',
    'home',
    { tail: 'collections/not_hex', root: 'https://example.org' },
  ],
  ['https://example.org/', 'home', { root: 'https://example.org' }],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('dspace', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(dspace.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Atom feed of a repository under its REST API root', () => {
      const value = { root: 'https://example.com/server' }
      const expected = 'https://example.com/server/opensearch/search?format=atom&query=*'

      expect(dspace.feeds.getFeedUrl('site', value, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of a repository under its REST API root', () => {
      const value = { root: 'https://example.com/server' }
      const expected = 'https://example.com/server/opensearch/search?format=rss&query=*'

      expect(dspace.feeds.getFeedUrl('site', value, 'rss')).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.com/server/' }
      const expected = 'https://example.com/server/opensearch/search?format=atom&query=*'

      expect(dspace.feeds.getFeedUrl('site', value, 'atom')).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org/api' }
      const expected = 'http://example.org/api/opensearch/search?format=rss&query=*'

      expect(dspace.feeds.getFeedUrl('site', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the site feed without a root', () => {
      const value = {}

      expect(dspace.feeds.getFeedUrl('site', value, 'atom')).toBeUndefined()
    })

    it('should build the Atom feed of a collection', () => {
      const value = {
        root: 'https://example.com/server',
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=atom&query=*&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b'

      expect(dspace.feeds.getFeedUrl('collection', value, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of a collection', () => {
      const value = {
        root: 'https://example.com/server',
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=rss&query=*&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b'

      expect(dspace.feeds.getFeedUrl('collection', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a community', () => {
      const value = {
        root: 'https://example.com/server',
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=atom&query=*&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b'

      expect(dspace.feeds.getFeedUrl('community', value, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of a community', () => {
      const value = {
        root: 'https://example.com/server',
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=rss&query=*&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b'

      expect(dspace.feeds.getFeedUrl('community', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the collection feed without a uuid', () => {
      const value = { root: 'https://example.com/server' }

      expect(dspace.feeds.getFeedUrl('collection', value, 'atom')).toBeUndefined()
    })

    it('should return undefined for the community feed without a root', () => {
      const value = { uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b' }

      expect(dspace.feeds.getFeedUrl('community', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a collection with its hint and format', () => {
      const value = {
        root: 'https://example.com/server',
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/server/opensearch/search?format=rss&query=*&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
        hint: {
          key: 'dspace:collection',
          format: 'rss',
        },
      }

      expect(dspace.feeds.getFeedEntry('collection', value, 'rss')).toEqual(expected)
    })

    it('should return the Atom feed of a repository with its hint and format', () => {
      const value = { root: 'https://example.com/server' }
      const expected: FeedEntry = {
        uri: 'https://example.com/server/opensearch/search?format=atom&query=*',
        hint: {
          key: 'dspace:site',
          format: 'atom',
        },
      }

      expect(dspace.feeds.getFeedEntry('site', value, 'atom')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed under a REST API root passed for a page', () => {
      const value = 'https://example.com/home'
      const params = { root: 'https://example.com/server' }
      const expected = 'https://example.com/server/opensearch/search?format=rss&query=*'
      const pageFeeds = dspace.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('site', params, 'rss')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/server/opensearch/search?format=atom&query=*'

      expect(getMainFeedUrl(value, [dspace])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = dspace.pages.read(value, options)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(dspace.pages.read(value, options)).toBeUndefined()
    })
  })
})
