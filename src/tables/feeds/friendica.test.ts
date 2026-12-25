import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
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
      expect(friendica.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/profile/admin'

      expect(friendica.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin'
      const pageFeeds = friendica.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the comments feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/comments'
      const pageFeeds = friendica.forSite(value)

      expect(pageFeeds?.getFeedUrl('comments', { values: params })).toBe(expected)
    })

    it('should build the replies feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/replies'
      const pageFeeds = friendica.forSite(value)

      expect(pageFeeds?.getFeedUrl('replies', { values: params })).toBe(expected)
    })

    it('should build the activity feed on the server of a profile page', () => {
      const value = 'https://example.com/profile/admin'
      const params = { username: 'admin' }
      const expected = 'https://example.com/feed/admin/activity'
      const pageFeeds = friendica.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http server', () => {
      const value = 'http://example.org/profile/admin/photos'
      const params = { username: 'admin' }
      const expected = 'http://example.org/feed/admin'
      const pageFeeds = friendica.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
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
      const pageFeeds = friendica.forSite(value)

      expect(pageFeeds?.getFeedEntry('replies', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a server', () => {
      const value = 'http://example.com/feed/admin'

      expect(friendica.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
