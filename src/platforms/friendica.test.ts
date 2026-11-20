import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { friendica } from './friendica.js'

const feedValues: Array<string> = [
  'https://example.com/feed/admin',
  'https://example.com/feed/admin/comments',
  'https://example.com/feed/admin/replies',
  'https://example.com/feed/admin/activity',
]

describe('friendica', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(friendica.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/profile/admin'

      expect(friendica.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin'
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should build the comments feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/comments'
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('comments', params)).toBe(expected)
    })

    it('should build the replies feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/replies'
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('replies', params)).toBe(expected)
    })

    it('should build the activity feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/activity'
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('activity', params)).toBe(expected)
    })

    it('should keep the scheme of an http server', () => {
      const value = 'http://example.org/profile/admin/photos'
      const params = { username: 'admin' }
      const expected = 'http://example.org/feed/admin'
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should build the posts feed under a root with a base path', () => {
      const value = {
        root: 'https://example.org/social',
        username: 'admin',
      }
      const expected = 'https://example.org/social/feed/admin'

      expect(friendica.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        root: 'https://example.org/social/',
        username: 'admin',
      }
      const expected = 'https://example.org/social/feed/admin'

      expect(friendica.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should encode a space and a slash in a username', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'a b/c' }
      const expected = 'https://example.com/feed/a%20b%2Fc'
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = 'https://example.com/profile/admin'
      const params = {}
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { username: 'admin' }

      expect(friendica.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the replies feed with its hint', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed/admin/replies',
        hint: { key: 'friendica:replies' },
      }
      const pageFeeds = friendica.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('replies', params)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(friendica.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a server', () => {
      const value = 'http://example.com/feed/admin'

      expect(getMainFeedUrl(value, [friendica])).toBeUndefined()
    })
  })
})
