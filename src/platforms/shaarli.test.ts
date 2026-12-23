import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { shaarli } from './shaarli.js'

const feedValues: Array<string> = [
  'https://example.com/feed/rss',
  'https://example.com/feed/atom',
  'https://example.com/?do=rss',
  'https://example.com/links/feed/rss',
  'https://example.com/links/?do=rss',
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.org/', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/links/', 'site', { scheme: 'https', host: 'example.org', base: ['links'] }],
  [
    'https://example.org/links/shaare/abc123',
    'site',
    { hash: 'abc123', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/shaare/N2mbHQ',
    'site',
    { hash: 'N2mbHQ', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/tags/cloud', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/tags/list', 'site', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/picture-wall', 'site', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/links/daily',
    'site',
    { scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/links/?searchtags=web',
    'site',
    { searchtags: 'web', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/links/index.PHP?searchtags=web',
    'site',
    { script: 'index.PHP', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  ['https://example.org/links', 'site', { scheme: 'https', host: 'example.org', base: ['links'] }],
  ['https://example.org/feed/rss', 'site', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/links/feed/atom',
    'site',
    { base: ['links'], scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/links/daily-rss',
    'site',
    { base: ['links'], scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/links/?do=rss',
    'site',
    { base: ['links'], scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/links/index.php/feed/atom',
    'site',
    { script: 'index.php', scheme: 'https', host: 'example.org', base: ['links'] },
  ],
  [
    'https://example.org/index.php/daily',
    'site',
    { script: 'index.php', scheme: 'https', host: 'example.org' },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/links/feed/rss', 'https://example.org/links/'],
  ['https://example.org/links/feed/atom', 'https://example.org/links/'],
  ['https://example.org/links/daily-rss', 'https://example.org/links/daily'],
]

describe('shaarli', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(shaarli.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the rss feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/rss'

      expect(shaarli.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the atom feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/atom'

      expect(shaarli.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the rss feed under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected = 'https://example.com/links/feed/rss'

      expect(shaarli.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the atom feed under a base with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/links/feed/atom',
        hint: { key: 'shaarli:posts', format: 'atom' },
      }

      expect(shaarli.feeds.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the rss feed under /feed/rss and under the legacy query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/feed/rss', 'https://example.com/?do=rss'],
        hint: { key: 'shaarli:posts', format: 'rss' },
      }

      expect(shaarli.feeds.getFeedSpellings('posts', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return both rss spellings under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/links/feed/rss', 'https://example.com/links/?do=rss'],
        hint: { key: 'shaarli:posts', format: 'rss' },
      }

      expect(shaarli.feeds.getFeedSpellings('posts', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the atom feed under its one spelling', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['links'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/links/feed/atom',
        hint: { key: 'shaarli:posts', format: 'atom' },
      }

      expect(shaarli.feeds.getFeedSpellings('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the atom feed with its hint at the origin of a page', () => {
      const value = 'https://example.com/?searchtags=web'
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/atom',
        hint: { key: 'shaarli:posts', format: 'atom' },
      }
      const pageFeeds = shaarli.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts', { format: 'atom' })).toEqual(expected)
    })

    it('should keep the http scheme of the page in both rss spellings', () => {
      const value = 'http://example.com/?searchtags=web'
      const expected: FeedSpellings = {
        uri: ['http://example.com/feed/rss', 'http://example.com/?do=rss'],
        hint: { key: 'shaarli:posts', format: 'rss' },
      }
      const pageFeeds = shaarli.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for the legacy rss feed over http', () => {
      const value = 'http://example.com/?do=rss'

      expect(getMainFeedUrl(value, [shaarli])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(shaarli.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it('should build the page of an install from a feed URL routed through its script', () => {
      const value = 'https://example.org/links/index.php/feed/atom'
      const values = shaarli.pages.readUrl(value, { isAnyHost: true })?.values
      const expected = 'https://example.org/links'

      expect(shaarli.pages.buildUrl('site', values)).toBe(expected)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(shaarli.pages, [value, key, params], false, { isAnyHost: true })
    })
  })
})
