import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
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
      expect(mastodon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://example.com/@Bob'

      expect(mastodon.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed on the server of a profile page', () => {
      const value = 'https://example.com/@Bob'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should keep the at sign of an account on another server', () => {
      const value = 'https://example.com/@bob@example.org'
      const params = { username: 'bob@example.org' }
      const expected = 'https://example.com/@bob@example.org.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = 'https://example.com/@Bob'
      const params = { username: 'a b' }
      const expected = 'https://example.com/@a%20b.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBe(expected)
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = 'https://example.com/@Bob'
      const params = {}
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params)).toBeUndefined()
    })

    it('should build the replies feed of a user', () => {
      const value = 'https://example.com/@Bob/with_replies'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob/with_replies.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('replies', params)).toBe(expected)
    })

    it('should return undefined for the replies feed without a username', () => {
      const value = 'https://example.com/@Bob/with_replies'
      const params = {}
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('replies', params)).toBeUndefined()
    })

    it('should build the media feed of a user', () => {
      const value = 'https://example.com/@Bob/media'
      const params = { username: 'Bob' }
      const expected = 'https://example.com/@Bob/media.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('media', params)).toBe(expected)
    })

    it('should return undefined for the media feed without a username', () => {
      const value = 'https://example.com/@Bob/media'
      const params = {}
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('media', params)).toBeUndefined()
    })

    it('should build the feed of a tag of a user', () => {
      const value = 'https://example.com/@Bob/tagged/mastodev'
      const params = {
        username: 'Bob',
        tag: 'mastodev',
      }
      const expected = 'https://example.com/@Bob/tagged/mastodev.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tagged', params)).toBe(expected)
    })

    it('should return undefined for the tagged feed without a tag', () => {
      const value = 'https://example.com/@Bob'
      const params = { username: 'Bob' }
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tagged', params)).toBeUndefined()
    })

    it('should return undefined for the tagged feed without a username', () => {
      const value = 'https://example.com/tags/mastodev'
      const params = { tag: 'mastodev' }
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tagged', params)).toBeUndefined()
    })

    it('should build the feed of a tag', () => {
      const value = 'https://example.com/tags/javascript'
      const params = { tag: 'javascript' }
      const expected = 'https://example.com/tags/javascript.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should encode a non-ASCII letter in a tag', () => {
      const value = 'https://example.com/tags/caf%C3%A9'
      const params = { tag: 'café' }
      const expected = 'https://example.com/tags/caf%C3%A9.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should encode a slash in a tag', () => {
      const value = 'https://example.com/tags/javascript'
      const params = { tag: 'a/b' }
      const expected = 'https://example.com/tags/a%2Fb.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = 'https://example.com/tags/javascript'
      const params = {}
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBeUndefined()
    })

    it('should keep the scheme of an http server', () => {
      const value = 'http://example.org/tags/hugo/'
      const params = { tag: 'hugo' }
      const expected = 'http://example.org/tags/hugo.rss'
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should build the posts feed under a root', () => {
      const value = {
        root: 'https://example.com',
        username: 'Bob',
      }
      const expected = 'https://example.com/@Bob.rss'

      expect(mastodon.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      const value = { username: 'Bob' }

      expect(mastodon.feeds.getFeedUrl('posts', value)).toBeUndefined()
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
      const pageFeeds = mastodon.feeds.forUrl(value)

      expect(pageFeeds?.getFeedEntry('tagged', params)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(mastodon.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/@Bob.rss'

      expect(getMainFeedUrl(value, [mastodon])).toBeUndefined()
    })
  })
})
