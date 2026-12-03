import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { mediawiki } from './mediawiki.js'

const feedValues: Array<string> = [
  'https://example.com/w/index.php?title=Main_Page&action=history&feed=atom',
  'https://example.com/w/index.php?title=Special:RecentChanges&feed=atom',
  'https://example.com/index.php?title=Special%3ARecentChanges&feed=atom',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/w/api.php?action=rsd',
    'rsd',
    { scheme: 'https', host: 'example.org', base: ['w'] },
  ],
  ['http://example.org/api.php?action=rsd', 'rsd', { scheme: 'http', host: 'example.org' }],
]

const refusedAnyHostPageValues: Array<string> = [
  'https://example.org/w/api.php?action=query',
  'https://example.org/w/api.php',
  'https://example.org/wiki/Main_Page',
  'not-a-url',
]

describe('mediawiki', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(mediawiki.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the history feed of a page under a script path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
        title: 'Main_Page',
      }
      const expected = 'https://example.com/w/index.php?title=Main_Page&action=history&feed=atom'

      expect(mediawiki.feeds.getFeedUrl('history', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the history feed of a page under the origin', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        title: 'Main_Page',
      }
      const expected = 'https://example.com/index.php?title=Main_Page&action=history&feed=atom'

      expect(mediawiki.feeds.getFeedUrl('history', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should keep a namespace colon and encode a space in a title', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
        title: 'Talk:Main Page',
      }
      const expected =
        'https://example.com/w/index.php?title=Talk:Main%20Page&action=history&feed=atom'

      expect(mediawiki.feeds.getFeedUrl('history', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should keep parentheses in a title', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
        title: 'Atom_(web_standard)',
      }
      const expected =
        'https://example.com/w/index.php?title=Atom_(web_standard)&action=history&feed=atom'

      expect(mediawiki.feeds.getFeedUrl('history', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should keep a slash and encode quotes in a title', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
        title: 'AC/DC_"Live"',
      }
      const expected =
        'https://example.com/w/index.php?title=AC/DC_%22Live%22&action=history&feed=atom'

      expect(mediawiki.feeds.getFeedUrl('history', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should return undefined for the history feed without a title', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
      }
      const feedUrl = mediawiki.feeds.getFeedUrl('history', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
    })

    it('should return undefined for the history feed without a host', () => {
      const value = { title: 'Main_Page' }
      const feedUrl = mediawiki.feeds.getFeedUrl('history', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
    })

    it('should build the recent changes feed under a script path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
      }
      const expected = 'https://example.com/w/index.php?title=Special:RecentChanges&feed=atom'

      expect(mediawiki.feeds.getFeedUrl('recent-changes', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should return undefined for the recent changes feed without a host', () => {
      const value = {}
      const feedUrl = mediawiki.feeds.getFeedUrl('recent-changes', {
        values: value,
        format: 'atom',
      })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it('should read a title written with a plus as a space on any host', () => {
      const value = 'https://example.com/w/index.php?title=Talk:Main+Page&action=history&feed=atom'
      const options = { isAnyHost: true }
      const expected = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
        title: 'Talk:Main Page',
      }
      const feed = mediawiki.feeds.readUrl(value, options)

      expect(feed?.values).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the recent changes feed at the origin of a page', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const expected = 'https://example.com/index.php?title=Special:RecentChanges&feed=atom'
      const pageFeeds = mediawiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', { format: 'atom' })).toBe(expected)
    })

    it('should build the recent changes feed with its hint under a base the caller names', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const params = { base: ['w'] }
      const expected: FeedEntry = {
        uri: 'https://example.com/w/index.php?title=Special:RecentChanges&feed=atom',
        hint: { key: 'mediawiki:recent-changes', format: 'atom' },
      }
      const pageFeeds = mediawiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('recent-changes', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should build the history feed with its hint under a base the caller names', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const params = {
        base: ['w'],
        title: 'Main_Page',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/w/index.php?title=Main_Page&action=history&feed=atom',
        hint: { key: 'mediawiki:history', format: 'atom' },
      }
      const pageFeeds = mediawiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('history', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/wiki/Main_Page'
      const params = { title: 'Main_Page' }
      const expected = 'http://example.com/index.php?title=Main_Page&action=history&feed=atom'
      const pageFeeds = mediawiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('history', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(mediawiki.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a recent changes feed over http', () => {
      const value = 'http://example.com/w/index.php?title=Special:RecentChanges&feed=atom'

      expect(getMainFeedUrl(value, [mediawiki])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = mediawiki.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedAnyHostPageValues)('should return undefined on any host for %s', (value) => {
      const options = { isAnyHost: true }

      expect(mediawiki.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.org/w/Api.php?action=rsd'
      const options = { isAnyHost: true }
      const page = mediawiki.pages.readUrl(value, options)

      expect(page?.key).toBe('rsd')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
