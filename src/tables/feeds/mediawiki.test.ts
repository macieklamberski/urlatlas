import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { mediawiki } from './mediawiki.js'

const feedValues: Array<string> = [
  'https://example.com/w/index.php?title=Main_Page&action=history&feed=atom',
  'https://example.com/w/index.php?title=Special:RecentChanges&feed=atom',
  'https://example.com/index.php?title=Special%3ARecentChanges&feed=atom',
]

describe('mediawiki', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(mediawiki.getFeedHint(value)).toBeUndefined()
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

      expect(mediawiki.getFeedUrl('history', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the history feed of a page under the origin', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        title: 'Main_Page',
      }
      const expected = 'https://example.com/index.php?title=Main_Page&action=history&feed=atom'

      expect(mediawiki.getFeedUrl('history', { values: value, format: 'atom' })).toBe(expected)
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

      expect(mediawiki.getFeedUrl('history', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the recent changes feed under a script path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['w'],
      }
      const expected = 'https://example.com/w/index.php?title=Special:RecentChanges&feed=atom'

      expect(mediawiki.getFeedUrl('recent-changes', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the recent changes feed at the origin of a page', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const expected = 'https://example.com/index.php?title=Special:RecentChanges&feed=atom'
      const pageFeeds = mediawiki.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', { format: 'atom' })).toBe(expected)
    })

    it('should build the recent changes feed with its hint under a base the caller names', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const params = { base: ['w'] }
      const expected: FeedEntry = {
        uri: 'https://example.com/w/index.php?title=Special:RecentChanges&feed=atom',
        hint: { key: 'mediawiki:recent-changes', format: 'atom' },
      }
      const pageFeeds = mediawiki.forSite(value)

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
      const pageFeeds = mediawiki.forSite(value)

      expect(pageFeeds?.getFeedEntry('history', { values: params, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/wiki/Main_Page'
      const params = { title: 'Main_Page' }
      const expected = 'http://example.com/index.php?title=Main_Page&action=history&feed=atom'
      const pageFeeds = mediawiki.forSite(value)

      expect(pageFeeds?.getFeedUrl('history', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a recent changes feed over http', () => {
      const value = 'http://example.com/w/index.php?title=Special:RecentChanges&feed=atom'

      expect(mediawiki.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
