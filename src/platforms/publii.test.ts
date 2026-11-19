import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { publii } from './publii.js'

const feedValues: Array<string> = [
  'https://example.com/feed.xml',
  'https://example.com/feed.json',
  'https://example.com/blog/feed.xml',
]

describe('publii', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(publii.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the atom feed under a root', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/feed.xml'

      expect(publii.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should build the json feed under a root', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/feed.json'

      expect(publii.feeds.getFeedUrl('posts', value, 'json')).toBe(expected)
    })

    it('should build the feed under a root with a base path', () => {
      const value = { root: 'https://example.com/blog' }
      const expected = 'https://example.com/blog/feed.json'

      expect(publii.feeds.getFeedUrl('posts', value, 'json')).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.com/blog/' }
      const expected = 'https://example.com/blog/feed.xml'

      expect(publii.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org' }
      const expected = 'http://example.org/feed.json'

      expect(publii.feeds.getFeedUrl('posts', value, 'json')).toBe(expected)
    })

    it('should return undefined for the posts feed without a root', () => {
      const value = {}

      expect(publii.feeds.getFeedUrl('posts', value, 'atom')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the atom feed with its format in the hint', () => {
      const value = { root: 'https://example.com/blog' }
      const expected: FeedEntry = {
        uri: 'https://example.com/blog/feed.xml',
        hint: { key: 'publii:posts', format: 'atom' },
      }

      expect(publii.feeds.getFeedEntry('posts', value, 'atom')).toEqual(expected)
    })

    it('should return the json feed with its format in the hint', () => {
      const value = { root: 'https://example.com/blog' }
      const expected: FeedEntry = {
        uri: 'https://example.com/blog/feed.json',
        hint: { key: 'publii:posts', format: 'json' },
      }

      expect(publii.feeds.getFeedEntry('posts', value, 'json')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the atom feed at the origin of a page', () => {
      const value = 'https://example.com/about.html'
      const expected = 'https://example.com/feed.xml'
      const feedUrl = publii.feeds.forUrl(value)?.getFeedUrl('posts', {}, 'atom')

      expect(feedUrl).toBe(expected)
    })

    it('should build the json feed at the origin of a page', () => {
      const value = 'https://example.com/about.html'
      const expected = 'https://example.com/feed.json'
      const feedUrl = publii.feeds.forUrl(value)?.getFeedUrl('posts', {}, 'json')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/blog/post.html'
      const expected = 'http://example.org/feed.xml'
      const feedUrl = publii.feeds.forUrl(value)?.getFeedUrl('posts', {}, 'atom')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed under the root given for a page', () => {
      const value = 'https://example.com/blog/post.html'
      const params = { root: 'https://example.com/blog' }
      const expected = 'https://example.com/blog/feed.xml'
      const feedUrl = publii.feeds.forUrl(value)?.getFeedUrl('posts', params, 'atom')

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed over http', () => {
      const value = 'http://example.com/feed.xml'

      expect(getMainFeedUrl(value, [publii])).toBeUndefined()
    })
  })
})
