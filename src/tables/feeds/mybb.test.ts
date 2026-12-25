import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { mybb } from './mybb.js'

const feedValues: Array<string> = [
  'https://example.com/community/syndication.php',
  'https://example.com/community/syndication.php?type=atom1.0',
  'https://example.com/community/syndication.php?fid=12',
  'https://example.com/community/syndication.php?type=atom1.0&fid=12',
]

describe('mybb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(mybb.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a forum page', () => {
      const value = 'https://example.com/community/forumdisplay.php?fid=12'

      expect(mybb.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS threads feed under a board URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }
      const expected = 'https://example.com/community/syndication.php'

      expect(mybb.getFeedUrl('threads', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom threads feed under a board URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }
      const expected = 'https://example.com/community/syndication.php?type=atom1.0'

      expect(mybb.getFeedUrl('threads', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?fid=12'

      expect(mybb.getFeedUrl('forum', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?type=atom1.0&fid=12'

      expect(mybb.getFeedUrl('forum', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should drop the trailing slash of a board URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
      }
      const expected = 'https://example.com/community/syndication.php'

      expect(mybb.getFeedUrl('threads', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a forum with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/community/syndication.php?type=atom1.0&fid=12',
        hint: { key: 'mybb:forum', format: 'atom' },
      }

      expect(mybb.getFeedEntry('forum', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the threads feed at the origin of a page', () => {
      const value = 'https://example.org/index.php'
      const params = {}
      const expected = 'https://example.org/syndication.php'
      const pageFeeds = mybb.forSite(value)

      expect(pageFeeds?.getFeedUrl('threads', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/index.php'
      const params = { forumId: '12' }
      const expected = 'http://example.org/syndication.php?type=atom1.0&fid=12'
      const pageFeeds = mybb.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build under the board URL given over the origin of the page', () => {
      const value = 'https://example.com/community/forumdisplay.php?fid=12'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '12',
      }
      const expected = 'https://example.com/community/syndication.php?fid=12'
      const pageFeeds = mybb.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a forum feed over http', () => {
      const value = 'http://example.com/community/syndication.php?fid=12'

      expect(mybb.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
