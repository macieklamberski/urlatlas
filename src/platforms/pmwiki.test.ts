import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { pmwiki } from './pmwiki.js'

const feedValues: Array<string> = [
  'https://example.com/pmwiki.php?n=Site.AllRecentChanges&action=rss',
  'https://example.com/wiki/?n=Main.RecentChanges&action=atom',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/Main/HomePage',
    'page',
    { group: 'Main', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/Projects',
    'page',
    { group: 'Projects', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/wiki/Cookbook/WebFeeds',
    'page',
    { group: 'Cookbook', scheme: 'https', host: 'example.com', base: ['wiki'] },
  ],
  [
    'https://example.com/index.php/Main/RecentChanges',
    'page',
    { group: 'Main', scheme: 'https', host: 'example.com', base: ['index.php'] },
  ],
  [
    'https://example.com/Projects/Router-Tools',
    'page',
    { group: 'Projects', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/pmwiki.php?n=Main.HomePage',
    'page',
    { group: 'Main', page: 'HomePage', scheme: 'https', host: 'example.com', base: ['pmwiki.php'] },
  ],
  [
    'https://example.com/pmwiki.php?n=Main/HomePage',
    'page',
    { group: 'Main', page: 'HomePage', scheme: 'https', host: 'example.com', base: ['pmwiki.php'] },
  ],
  [
    'https://example.com/pmwiki.php?n=Main',
    'page',
    { group: 'Main', scheme: 'https', host: 'example.com', base: ['pmwiki.php'] },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/wiki/pmwiki.php',
    'home',
    { scheme: 'https', host: 'example.com', base: ['wiki', 'pmwiki.php'] },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('pmwiki', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(pmwiki.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS site changes feed on a script URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
      }
      const expected = 'https://example.com/pmwiki.php?n=Site.AllRecentChanges&action=rss'

      expect(pmwiki.feeds.getFeedUrl('site-changes', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom site changes feed on a script URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
      }
      const expected = 'https://example.com/pmwiki.php?n=Site.AllRecentChanges&action=atom'

      expect(pmwiki.feeds.getFeedUrl('site-changes', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS changes feed of a group', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
        group: 'Main',
      }
      const expected = 'https://example.com/pmwiki.php?n=Main.RecentChanges&action=rss'

      expect(pmwiki.feeds.getFeedUrl('group-changes', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom changes feed of a group', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
        group: 'Main',
      }
      const expected = 'https://example.com/pmwiki.php?n=Main.RecentChanges&action=atom'

      expect(pmwiki.feeds.getFeedUrl('group-changes', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should encode a non-ASCII group', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
        group: 'Группа',
      }
      const expected =
        'https://example.com/pmwiki.php?n=%D0%93%D1%80%D1%83%D0%BF%D0%BF%D0%B0.RecentChanges&action=rss'

      expect(pmwiki.feeds.getFeedUrl('group-changes', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the group changes feed without a group', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
      }
      const feedUrl = pmwiki.feeds.getFeedUrl('group-changes', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the group changes feed without a host', () => {
      const value = { group: 'Main' }
      const feedUrl = pmwiki.feeds.getFeedUrl('group-changes', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom changes feed of a group with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
        group: 'Main',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/pmwiki.php?n=Main.RecentChanges&action=atom',
        hint: {
          key: 'pmwiki:group-changes',
          format: 'atom',
        },
      }

      expect(pmwiki.feeds.getFeedEntry('group-changes', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('forUrl', () => {
    it('should build the site changes feed under a root passed for a page', () => {
      const value = 'http://example.org/wiki/Main/HomePage'
      const params = {
        scheme: 'http',
        host: 'example.org',
        base: ['wiki'],
      }
      const expected = 'http://example.org/wiki?n=Site.AllRecentChanges&action=atom'
      const pageFeeds = pmwiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site-changes', { values: params, format: 'atom' })).toBe(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site changes feed over http', () => {
      const value = 'http://example.com/pmwiki.php?n=Site.AllRecentChanges&action=rss'

      expect(getMainFeedUrl(value, [pmwiki])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = pmwiki.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(pmwiki.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/pmwiki.php?N=Main.HomePage'
      const options = { isAnyHost: true }
      const page = pmwiki.pages.readUrl(value, options)

      expect(page?.key).toBe('page')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
