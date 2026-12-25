import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { mastodon } from './mastodon.js'

const feedValues: Array<string> = [
  'https://example.com/@Bob.rss',
  'https://example.com/@Bob/with_replies.rss',
  'https://example.com/@Bob/media.rss',
  'https://example.com/@Bob/tagged/mastodev.rss',
  'https://example.com/tags/javascript.rss',
]

describe('mastodon', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(mastodon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/@Bob'

      expect(mastodon.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the server of a profile page', () => {
      const value = 'https://example.com/@Bob'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob.rss'
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should keep the at sign of an account on another server', () => {
      const value = 'https://example.com/@bob@example.org'
      const params = { username: 'bob@example.org' }
      const expected = 'https://example.com/@bob@example.org.rss'
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })

    it('should build the replies feed of a user', () => {
      const value = 'https://example.com/@Bob/with_replies'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob/with_replies.rss'
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedUrl('replies', { values: params })).toBe(expected)
    })

    it('should build the media feed of a user', () => {
      const value = 'https://example.com/@Bob/media'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob/media.rss'
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedUrl('media', { values: params })).toBe(expected)
    })

    it('should build the feed of a tag of a user', () => {
      const value = 'https://example.com/@Bob/tagged/mastodev'
      const params = {
        username: 'Bob',
        tag: 'mastodev',
      }
      const expected = 'https://example.com/@Bob/tagged/mastodev.rss'
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedUrl('tagged', { values: params })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.com/tags/javascript'
      const params = { tag: 'javascript' }
      const expected = 'https://example.com/tags/javascript.rss'
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http server', () => {
      const value = 'http://example.org/tags/hugo/'
      const params = { tag: 'hugo' }
      const expected = 'http://example.org/tags/hugo.rss'
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedUrl('tag', { values: params })).toBe(expected)
    })

    it('should build the posts feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        username: 'Bob',
      }
      const expected = 'https://example.com/@Bob.rss'

      expect(mastodon.getFeedUrl('posts', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a tag of a user with its hint', () => {
      const value = 'https://example.com/@Bob/tagged/mastodev'
      const params = {
        username: 'Bob',
        tag: 'mastodev',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/@Bob/tagged/mastodev.rss',
        hint: { key: 'mastodon:tagged' },
      }
      const pageFeeds = mastodon.forSite(value)

      expect(pageFeeds?.getFeedEntry('tagged', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/@Bob.rss'

      expect(mastodon.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
