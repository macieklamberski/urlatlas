import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { dspace } from './dspace.js'

const feedValues: Array<string> = [
  'https://example.com/server/opensearch/search?format=atom&query=*',
  'https://example.com/server/opensearch/search?format=rss&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*',
]

// A legacy feed path printed in another case reads as the lowercase path, which serves the feed.
const edgeFeedReadCases: Array<PageCase> = [
  ['https://example.com/Feed/RSS_2.0/Site', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/FEED/Atom_1.0/123456789/1',
    'collection',
    { scheme: 'https', host: 'example.com', prefix: '123456789', suffix: '1' },
  ],
  [
    'https://example.com/OpenSearch/Search?Format=RSS&query=*',
    'site',
    { scheme: 'https', host: 'example.com' },
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/Feed/RSS_2.0/Site', 'https://example.com/feed/rss_2.0/site'],
  [
    'https://example.com/FEED/Atom_1.0/123456789/1',
    'https://example.com/feed/atom_1.0/123456789/1',
  ],
  [
    'https://example.com/OpenSearch/Search?Format=RSS&query=*',
    'https://example.com/opensearch/search?format=rss&query=*',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.org/collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789',
    'collection',
    { uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/communities/0a1b2c3d-4e5f-6789-abcd-ef0123456789/search',
    'community',
    { uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/repo/collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789',
    'collection',
    {
      uuid: '0a1b2c3d-4e5f-6789-abcd-ef0123456789',
      scheme: 'https',
      host: 'example.org',
      base: ['repo'],
    },
  ],
  [
    'https://example.org/static/css/bootstrap/dspace-theme.css',
    'asset',
    { scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/jspui/static/css/bootstrap/dspace-theme.css',
    'asset',
    { scheme: 'https', host: 'example.org', base: ['jspui'] },
  ],
  [
    'https://example.org/jspui/static/css/bootstrap/bootstrap.min.css',
    'home',
    { scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/collections/not_hex', 'home', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/collections/376236b0-16ee-4ede-a680-dfa9c0b88e70abc',
    'collection',
    { uuid: '376236b0-16ee-4ede-a680-dfa9c0b88e70abc', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/items/6d99b708-56f6-4009-a700-b0f6aa2d671b',
    'home',
    { scheme: 'https', host: 'example.org' },
  ],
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
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
      }
      const expected = 'https://example.com/server/opensearch/search?format=atom&query=*'

      expect(dspace.feeds.getFeedUrl('site', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a repository under its REST API root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
      }
      const expected = 'https://example.com/server/opensearch/search?format=rss&query=*'

      expect(dspace.feeds.getFeedUrl('site', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['api'],
      }
      const expected = 'http://example.org/api/opensearch/search?format=rss&query=*'

      expect(dspace.feeds.getFeedUrl('site', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(dspace.feeds.getFeedUrl('site', { values: value, format: 'atom' })).toBeUndefined()
    })

    it('should build the Atom feed of a collection', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=atom&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*'

      expect(dspace.feeds.getFeedUrl('collection', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS feed of a collection', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=rss&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*'

      expect(dspace.feeds.getFeedUrl('collection', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a community', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=atom&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*'

      expect(dspace.feeds.getFeedUrl('community', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a community', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=rss&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*'

      expect(dspace.feeds.getFeedUrl('community', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the collection feed without a uuid', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
      }
      const feedUrl = dspace.feeds.getFeedUrl('collection', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the community feed without a host', () => {
      const value = { uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b' }

      expect(dspace.feeds.getFeedUrl('community', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should build the site feed under the default REST API path of a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/server/opensearch/search?format=atom&query=*'
      const feedUrl = dspace.feeds.getFeedUrl('site', {
        values: value,
        format: 'atom',
        variant: 'server',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the collection feed under the default REST API path of a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected =
        'https://example.com/server/opensearch/search?format=rss&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*'
      const feedUrl = dspace.feeds.getFeedUrl('collection', {
        values: value,
        format: 'rss',
        variant: 'server',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the DSpace 6 RSS 1.0 feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['jspui'],
      }
      const expected = 'https://example.com/jspui/feed/rss_1.0/site'
      const feedUrl = dspace.feeds.getFeedUrl('site', {
        values: value,
        format: 'rdf',
        variant: 'legacy',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the DSpace 6 Atom feed of a community by its handle', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['xmlui'],
        prefix: '123456789',
        suffix: '12',
      }
      const expected = 'https://example.com/xmlui/feed/atom_1.0/123456789/12'
      const feedUrl = dspace.feeds.getFeedUrl('community', {
        values: value,
        format: 'atom',
        variant: 'legacy',
      })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS feed of a collection with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
        uuid: '1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/server/opensearch/search?format=rss&scope=1f0a8a4c-2b7d-4e6f-9a3b-5c8d7e6f1a2b&query=*',
        hint: {
          key: 'dspace:collection',
          format: 'rss',
        },
      }

      expect(dspace.feeds.getFeedEntry('collection', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the Atom feed of a repository with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/server/opensearch/search?format=atom&query=*',
        hint: {
          key: 'dspace:site',
          format: 'atom',
        },
      }

      expect(dspace.feeds.getFeedEntry('site', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed under a REST API root passed for a page', () => {
      const value = 'https://example.com/home'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
      }
      const expected = 'https://example.com/server/opensearch/search?format=rss&query=*'
      const pageFeeds = dspace.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('read', () => {
    it('should read a DSpace 6 RSS 2.0 site feed under the root of its page', () => {
      const value = 'https://example.com/jspui/feed/rss_2.0/site'
      const options = { base: ['jspui'] }
      const match = dspace.feeds.readUrl(value, options)

      expect(match?.key).toBe('site')
      expect(match?.row.format).toBe('rss')
    })

    it('should read a site feed under the default REST API path as under its REST API root', () => {
      const value = 'https://example.com/server/opensearch/search?format=atom&query=*'
      const options = { isAnyHost: true }
      const expected = {
        scheme: 'https',
        host: 'example.com',
        base: ['server'],
      }
      const match = dspace.feeds.readUrl(value, options)

      expect(match?.values).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedReadCases)('should read %s as the %s feed', (value, key, params) => {
        expectRead(dspace.feeds, [value, key, params], true, { isAnyHost: true })
      })

      it.each(edgeFeedMainUrlCases)('should build the main URL of %s', (value, expected) => {
        const match = dspace.feeds.readUrl(value, { isAnyHost: true })
        const options = {
          values: match?.values,
          format: match?.row.format,
          variant: match?.row.variant,
        }
        const mainUrl = match && dspace.feeds.getFeedUrl(match.key, options)

        expect(mainUrl).toBe(expected)
      })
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
      expectRead(dspace.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(dspace.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/Collections/0a1b2c3d-4e5f-6789-abcd-ef0123456789'
      const options = { isAnyHost: true }
      const page = dspace.pages.readUrl(value, options)

      expect(page?.key).toBe('collection')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
