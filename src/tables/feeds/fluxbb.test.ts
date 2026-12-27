import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { fluxbb } from './fluxbb.js'

const feedValues: Array<string> = [
  'https://example.com/extern.php?action=feed&type=atom',
  'https://example.com/extern.php?action=feed&type=rss',
  'https://example.com/forum/extern.php?action=feed&fid=3&type=atom',
  'https://example.com/extern.php?action=feed&tid=7&type=atom',
  'https://example.com/forum/extern.php?action=feed&fid=3&type=rss',
  'https://example.com/extern.php?action=feed&tid=7&type=rss',
]

describe('fluxbb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(fluxbb.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '3',
      }
      const expected = 'https://example.com/extern.php?action=feed&fid=3&type=atom'

      expect(fluxbb.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under a base with a board path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '3',
      }
      const expected = 'https://example.com/forum/extern.php?action=feed&fid=3&type=atom'

      expect(fluxbb.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '3',
      }
      const expected = 'https://example.com/extern.php?action=feed&fid=3&type=rss'

      expect(fluxbb.getFeedUrl('forum', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '7',
      }
      const expected = 'https://example.com/extern.php?action=feed&tid=7&type=atom'

      expect(fluxbb.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '7',
      }
      const expected = 'https://example.com/extern.php?action=feed&tid=7&type=rss'

      expect(fluxbb.getFeedUrl('topic', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS posts feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/extern.php?action=feed&type=rss'

      expect(fluxbb.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/extern.php?action=feed&type=atom'

      expect(fluxbb.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/extern.php?action=feed&type=atom'

      expect(fluxbb.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS posts feed with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/extern.php?action=feed&type=rss',
        hint: {
          key: 'fluxbb:posts',
          format: 'rss',
        },
      }

      expect(fluxbb.getFeedEntry('posts', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the feed of a forum with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '3',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/extern.php?action=feed&fid=3&type=atom',
        hint: { key: 'fluxbb:forum', format: 'atom' },
      }

      expect(fluxbb.getFeedEntry('forum', { values: value })).toEqual(expected)
    })

    it('should read the RSS feed of a topic as the topic feed on any host', () => {
      const value = 'https://example.com/extern.php?action=feed&tid=7&type=rss'
      const options = { isAnyHost: true }
      const feed = fluxbb.readUrl(value, options)

      expect(feed?.key).toBe('topic')
      expect(feed?.row.format).toBe('rss')
    })
  })

  describe('forSite', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.com/viewforum.php?id=3'
      const expected = 'https://example.com/extern.php?action=feed&type=rss'
      const pageFeeds = fluxbb.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the forum feed at the origin of a page', () => {
      const value = 'https://example.com/viewforum.php?id=3'
      const params = { forumId: '3' }
      const expected = 'https://example.com/extern.php?action=feed&fid=3&type=atom'
      const pageFeeds = fluxbb.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params })).toBe(expected)
    })

    it('should build the posts feed under a base passed for a page', () => {
      const value = 'https://example.com/forum/viewtopic.php?id=7'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum/extern.php?action=feed&type=atom'
      const pageFeeds = fluxbb.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/extern.php?action=feed&type=atom'

      expect(fluxbb.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
