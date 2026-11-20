import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { mediawiki } from './mediawiki.js'

const feedValues: Array<string> = [
  'https://example.com/w/index.php?title=Main_Page&action=history&feed=atom',
  'https://example.com/w/index.php?title=Special:RecentChanges&feed=atom',
  'https://example.com/index.php?title=Special%3ARecentChanges&feed=atom',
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
        root: 'https://example.com/w',
        title: 'Main_Page',
      }
      const expected = 'https://example.com/w/index.php?action=history&feed=atom&title=Main_Page'

      expect(mediawiki.feeds.getFeedUrl('history', value, 'atom')).toBe(expected)
    })

    it('should build the history feed of a page under the origin', () => {
      const value = {
        root: 'https://example.com',
        title: 'Main_Page',
      }
      const expected = 'https://example.com/index.php?action=history&feed=atom&title=Main_Page'

      expect(mediawiki.feeds.getFeedUrl('history', value, 'atom')).toBe(expected)
    })

    it('should encode a namespace colon and a space in a title as a form does', () => {
      const value = {
        root: 'https://example.com/w',
        title: 'Talk:Main Page',
      }
      const expected =
        'https://example.com/w/index.php?action=history&feed=atom&title=Talk%3AMain+Page'

      expect(mediawiki.feeds.getFeedUrl('history', value, 'atom')).toBe(expected)
    })

    it('should encode parentheses in a title', () => {
      const value = {
        root: 'https://example.com/w',
        title: 'Atom_(web_standard)',
      }
      const expected =
        'https://example.com/w/index.php?action=history&feed=atom&title=Atom_%28web_standard%29'

      expect(mediawiki.feeds.getFeedUrl('history', value, 'atom')).toBe(expected)
    })

    it('should encode a slash and quotes in a title', () => {
      const value = {
        root: 'https://example.com/w',
        title: 'AC/DC_"Live"',
      }
      const expected =
        'https://example.com/w/index.php?action=history&feed=atom&title=AC%2FDC_%22Live%22'

      expect(mediawiki.feeds.getFeedUrl('history', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the history feed without a title', () => {
      const value = { root: 'https://example.com/w' }

      expect(mediawiki.feeds.getFeedUrl('history', value, 'atom')).toBeUndefined()
    })

    it('should return undefined for the history feed without a root', () => {
      const value = { title: 'Main_Page' }

      expect(mediawiki.feeds.getFeedUrl('history', value, 'atom')).toBeUndefined()
    })

    it('should build the recent changes feed under a script path', () => {
      const value = { root: 'https://example.com/w' }
      const expected = 'https://example.com/w/index.php?feed=atom&title=Special%3ARecentChanges'

      expect(mediawiki.feeds.getFeedUrl('recent-changes', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the recent changes feed without a root', () => {
      const value = {}

      expect(mediawiki.feeds.getFeedUrl('recent-changes', value, 'atom')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the recent changes feed at the origin of a page', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const expected = 'https://example.com/index.php?feed=atom&title=Special%3ARecentChanges'
      const pageFeeds = mediawiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', {}, 'atom')).toBe(expected)
    })

    it('should build the recent changes feed with its hint under a root the caller names', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const params = { root: 'https://example.com/w' }
      const expected: FeedEntry = {
        uri: 'https://example.com/w/index.php?feed=atom&title=Special%3ARecentChanges',
        hint: { key: 'mediawiki:recent-changes', format: 'atom' },
      }
      const pageFeeds = mediawiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('recent-changes', params, 'atom')).toEqual(expected)
    })

    it('should build the history feed with its hint under a root the caller names', () => {
      const value = 'https://example.com/wiki/Main_Page'
      const params = {
        root: 'https://example.com/w',
        title: 'Main_Page',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/w/index.php?action=history&feed=atom&title=Main_Page',
        hint: { key: 'mediawiki:history', format: 'atom' },
      }
      const pageFeeds = mediawiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('history', params, 'atom')).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/wiki/Main_Page'
      const params = { title: 'Main_Page' }
      const expected = 'http://example.com/index.php?action=history&feed=atom&title=Main_Page'
      const pageFeeds = mediawiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('history', params, 'atom')).toBe(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(mediawiki.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a recent changes feed over http', () => {
      const value = 'http://example.com/w/index.php?title=Special:RecentChanges&feed=atom'

      expect(getMainFeedUrl(value, [mediawiki])).toBeUndefined()
    })
  })
})
