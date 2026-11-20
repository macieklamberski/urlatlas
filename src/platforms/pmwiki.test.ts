import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { pmwiki } from './pmwiki.js'

const feedValues: Array<string> = [
  'https://example.com/pmwiki.php?n=Site.AllRecentChanges&action=rss',
  'https://example.com/wiki/?n=Main.RecentChanges&action=atom',
]

describe('pmwiki', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(pmwiki.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS site changes feed on a script URL', () => {
      const value = { root: 'https://example.com/pmwiki.php' }
      const expected = 'https://example.com/pmwiki.php?action=rss&n=Site.AllRecentChanges'

      expect(pmwiki.feeds.getFeedUrl('site-changes', value, 'rss')).toBe(expected)
    })

    it('should build the Atom site changes feed on a script URL', () => {
      const value = { root: 'https://example.com/pmwiki.php' }
      const expected = 'https://example.com/pmwiki.php?action=atom&n=Site.AllRecentChanges'

      expect(pmwiki.feeds.getFeedUrl('site-changes', value, 'atom')).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.com/pmwiki.php/' }
      const expected = 'https://example.com/pmwiki.php?action=rss&n=Site.AllRecentChanges'

      expect(pmwiki.feeds.getFeedUrl('site-changes', value, 'rss')).toBe(expected)
    })

    it('should keep the trailing slash of a script path written with two', () => {
      const value = { root: 'https://example.com/wiki//' }
      const expected = 'https://example.com/wiki/?action=rss&n=Site.AllRecentChanges'

      expect(pmwiki.feeds.getFeedUrl('site-changes', value, 'rss')).toBe(expected)
    })

    it('should build the RSS changes feed of a group', () => {
      const value = {
        root: 'https://example.com/pmwiki.php/',
        group: 'Main',
      }
      const expected = 'https://example.com/pmwiki.php?action=rss&n=Main.RecentChanges'

      expect(pmwiki.feeds.getFeedUrl('group-changes', value, 'rss')).toBe(expected)
    })

    it('should build the Atom changes feed of a group', () => {
      const value = {
        root: 'https://example.com/pmwiki.php/',
        group: 'Main',
      }
      const expected = 'https://example.com/pmwiki.php?action=atom&n=Main.RecentChanges'

      expect(pmwiki.feeds.getFeedUrl('group-changes', value, 'atom')).toBe(expected)
    })

    it('should encode a non-ASCII group', () => {
      const value = {
        root: 'https://example.com/pmwiki.php/',
        group: 'Группа',
      }
      const expected =
        'https://example.com/pmwiki.php?action=rss&n=%D0%93%D1%80%D1%83%D0%BF%D0%BF%D0%B0.RecentChanges'

      expect(pmwiki.feeds.getFeedUrl('group-changes', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the group changes feed without a group', () => {
      const value = { root: 'https://example.com/pmwiki.php/' }

      expect(pmwiki.feeds.getFeedUrl('group-changes', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for the group changes feed without a root', () => {
      const value = { group: 'Main' }

      expect(pmwiki.feeds.getFeedUrl('group-changes', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom changes feed of a group with its hint and format', () => {
      const value = {
        root: 'https://example.com/pmwiki.php/',
        group: 'Main',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/pmwiki.php?action=atom&n=Main.RecentChanges',
        hint: {
          key: 'pmwiki:group-changes',
          format: 'atom',
        },
      }

      expect(pmwiki.feeds.getFeedEntry('group-changes', value, 'atom')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site changes feed under a root passed for a page', () => {
      const value = 'http://example.org/wiki/Main/HomePage'
      const params = { root: 'http://example.org/wiki//' }
      const expected = 'http://example.org/wiki/?action=atom&n=Site.AllRecentChanges'
      const pageFeeds = pmwiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('site-changes', params, 'atom')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site changes feed over http', () => {
      const value = 'http://example.com/pmwiki.php?n=Site.AllRecentChanges&action=rss'

      expect(getMainFeedUrl(value, [pmwiki])).toBeUndefined()
    })
  })
})
