import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { misskey } from './misskey.js'

const feedValues: Array<string> = [
  'https://example.com/@alice.atom',
  'https://example.com/@alice.rss',
  'https://example.com/@alice.json',
]

describe('misskey', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(misskey.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a profile feed over http', () => {
      const value = 'http://example.com/@alice.atom'

      expect(getMainFeedUrl(value, [misskey])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the atom feed of a profile under a root', () => {
      const params = {
        root: 'https://example.com',
        username: 'alice',
      }
      const value = misskey.feeds.getFeedUrl('posts', params, 'atom')
      const expected = 'https://example.com/@alice.atom'

      expect(value).toBe(expected)
    })

    it('should build the rss feed of a profile under a root', () => {
      const params = {
        root: 'https://example.com',
        username: 'alice',
      }
      const value = misskey.feeds.getFeedUrl('posts', params, 'rss')
      const expected = 'https://example.com/@alice.rss'

      expect(value).toBe(expected)
    })

    it('should build the json feed of a profile under a root', () => {
      const params = {
        root: 'https://example.com',
        username: 'alice',
      }
      const value = misskey.feeds.getFeedUrl('posts', params, 'json')
      const expected = 'https://example.com/@alice.json'

      expect(value).toBe(expected)
    })

    it('should return undefined for a profile feed without a root', () => {
      const value = misskey.feeds.getFeedUrl('posts', { username: 'alice' }, 'atom')

      expect(value).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should build the atom feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/@alice/notes'
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice.atom',
        hint: { key: 'misskey:posts', format: 'atom' },
      }
      const feed = misskey.feeds.forUrl(value)?.getFeedEntry('posts', { username: 'alice' }, 'atom')

      expect(feed).toEqual(expected)
    })

    it('should build the rss feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/@alice/notes'
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice.rss',
        hint: { key: 'misskey:posts', format: 'rss' },
      }
      const feed = misskey.feeds.forUrl(value)?.getFeedEntry('posts', { username: 'alice' }, 'rss')

      expect(feed).toEqual(expected)
    })

    it('should build the json feed with its hint at the origin of a profile subpage', () => {
      const value = 'https://example.com/@alice/notes'
      const expected: FeedEntry = {
        uri: 'https://example.com/@alice.json',
        hint: { key: 'misskey:posts', format: 'json' },
      }
      const feed = misskey.feeds.forUrl(value)?.getFeedEntry('posts', { username: 'alice' }, 'json')

      expect(feed).toEqual(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/@alice'
      const params = { username: 'alice' }
      const expected = 'http://example.com/@alice.atom'
      const feedUrl = misskey.feeds.forUrl(value)?.getFeedUrl('posts', params, 'atom')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the host of a remote account in the feed name', () => {
      const value = 'https://example.com/@alice@social.example.org'
      const params = { username: 'alice@social.example.org' }
      const expected = 'https://example.com/@alice@social.example.org.atom'
      const feedUrl = misskey.feeds.forUrl(value)?.getFeedUrl('posts', params, 'atom')

      expect(feedUrl).toBe(expected)
    })

    it('should keep a dot in the local part of a remote account', () => {
      const value = 'https://example.com/@first.last@social.example.org'
      const params = { username: 'first.last@social.example.org' }
      const expected = 'https://example.com/@first.last@social.example.org.rss'
      const feedUrl = misskey.feeds.forUrl(value)?.getFeedUrl('posts', params, 'rss')

      expect(feedUrl).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = 'https://example.com/@alice'
      const params = { username: 'alice example' }
      const expected = 'https://example.com/@alice%20example.atom'
      const feedUrl = misskey.feeds.forUrl(value)?.getFeedUrl('posts', params, 'atom')

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for a profile feed without a username', () => {
      const value = 'https://example.com/explore'
      const feedUrl = misskey.feeds.forUrl(value)?.getFeedUrl('posts', {}, 'atom')

      expect(feedUrl).toBeUndefined()
    })
  })
})
