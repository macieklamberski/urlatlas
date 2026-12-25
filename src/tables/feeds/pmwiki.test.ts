import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { pmwiki } from './pmwiki.js'

const feedValues: Array<string> = [
  'https://example.com/pmwiki.php?n=Site.AllRecentChanges&action=rss',
  'https://example.com/wiki/?n=Main.RecentChanges&action=atom',
]

describe('pmwiki', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(pmwiki.getFeedHint(value)).toBeUndefined()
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

      expect(pmwiki.getFeedUrl('site-changes', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom site changes feed on a script URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
      }
      const expected = 'https://example.com/pmwiki.php?n=Site.AllRecentChanges&action=atom'

      expect(pmwiki.getFeedUrl('site-changes', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS changes feed of a group', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
        group: 'Main',
      }
      const expected = 'https://example.com/pmwiki.php?n=Main.RecentChanges&action=rss'

      expect(pmwiki.getFeedUrl('group-changes', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom changes feed of a group', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['pmwiki.php'],
        group: 'Main',
      }
      const expected = 'https://example.com/pmwiki.php?n=Main.RecentChanges&action=atom'

      expect(pmwiki.getFeedUrl('group-changes', { values: value, format: 'atom' })).toBe(expected)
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

      expect(pmwiki.getFeedEntry('group-changes', { values: value, format: 'atom' })).toEqual(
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
      const pageFeeds = pmwiki.forSite(value)

      expect(pageFeeds?.getFeedUrl('site-changes', { values: params, format: 'atom' })).toBe(
        expected,
      )
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site changes feed over http', () => {
      const value = 'http://example.com/pmwiki.php?n=Site.AllRecentChanges&action=rss'

      expect(pmwiki.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
