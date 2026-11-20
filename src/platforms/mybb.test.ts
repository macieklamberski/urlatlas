import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { mybb } from './mybb.js'

const feedValues: Array<string> = [
  'https://example.com/community/syndication.php',
  'https://example.com/community/syndication.php?type=atom1.0',
  'https://example.com/community/syndication.php?fid=12',
  'https://example.com/community/syndication.php?fid=12&type=atom1.0',
]

describe('mybb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(mybb.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum page', () => {
      const value = 'https://example.com/community/forumdisplay.php?fid=12'

      expect(mybb.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS threads feed under a board URL', () => {
      const value = { root: 'https://example.com/community' }
      const expected = 'https://example.com/community/syndication.php'

      expect(mybb.feeds.getFeedUrl('threads', value, 'rss')).toBe(expected)
    })

    it('should build the Atom threads feed under a board URL', () => {
      const value = { root: 'https://example.com/community' }
      const expected = 'https://example.com/community/syndication.php?type=atom1.0'

      expect(mybb.feeds.getFeedUrl('threads', value, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of a forum', () => {
      const value = {
        root: 'https://example.com/community',
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?fid=12'

      expect(mybb.feeds.getFeedUrl('forum', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a forum', () => {
      const value = {
        root: 'https://example.com/community',
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?fid=12&type=atom1.0'

      expect(mybb.feeds.getFeedUrl('forum', value, 'atom')).toBe(expected)
    })

    it('should drop the trailing slash of a board URL', () => {
      const value = { root: 'https://example.com/community/' }
      const expected = 'https://example.com/community/syndication.php'

      expect(mybb.feeds.getFeedUrl('threads', value, 'rss')).toBe(expected)
    })

    it('should encode an ampersand in a forum id', () => {
      const value = {
        root: 'https://example.com/community',
        forumId: '1&2',
      }
      const expected = 'https://example.com/community/syndication.php?fid=1%262'

      expect(mybb.feeds.getFeedUrl('forum', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the forum feed without a forum id', () => {
      const value = { root: 'https://example.com/community' }

      expect(mybb.feeds.getFeedUrl('forum', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for the forum feed without a board URL', () => {
      const value = { forumId: '12' }

      expect(mybb.feeds.getFeedUrl('forum', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for the threads feed without a board URL', () => {
      const value = {}

      expect(mybb.feeds.getFeedUrl('threads', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a forum with its hint', () => {
      const value = {
        root: 'https://example.com/community',
        forumId: '12',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/community/syndication.php?fid=12&type=atom1.0',
        hint: { key: 'mybb:forum', format: 'atom' },
      }

      expect(mybb.feeds.getFeedEntry('forum', value, 'atom')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the threads feed at the origin of a page', () => {
      const value = 'https://example.org/index.php'
      const params = {}
      const expected = 'https://example.org/syndication.php'
      const pageFeeds = mybb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('threads', params, 'rss')).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/index.php'
      const params = { forumId: '12' }
      const expected = 'http://example.org/syndication.php?fid=12&type=atom1.0'
      const pageFeeds = mybb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('forum', params, 'atom')).toBe(expected)
    })

    it('should build under the board URL given over the origin of the page', () => {
      const value = 'https://example.com/community/forumdisplay.php?fid=12'
      const params = {
        root: 'https://example.com/community',
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?fid=12'
      const pageFeeds = mybb.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('forum', params, 'rss')).toBe(expected)
    })

    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(mybb.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a forum feed over http', () => {
      const value = 'http://example.com/community/syndication.php?fid=12'

      expect(getMainFeedUrl(value, [mybb])).toBeUndefined()
    })
  })
})
