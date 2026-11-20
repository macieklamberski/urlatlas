import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { smf } from './smf.js'

const feedValues: Array<string> = [
  'https://example.com/forum/index.php?action=.xml;type=rss2',
  'https://example.com/forum/index.php?action=.xml;type=atom',
  'https://example.com/forum/index.php?action=.xml;type=rss2;board=11',
  'https://example.com/forum/index.php?action=.xml;type=atom;board=11',
]

describe('smf', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(smf.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a board page', () => {
      const value = 'https://example.com/forum/index.php?board=11.0'

      expect(smf.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed under a forum URL', () => {
      const value = { root: 'https://example.com/forum/index.php' }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2'

      expect(smf.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should build the Atom posts feed under a forum URL', () => {
      const value = { root: 'https://example.com/forum/index.php' }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=atom'

      expect(smf.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should build the RSS feed of a board', () => {
      const value = {
        root: 'https://example.com/forum/index.php',
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=11'

      expect(smf.feeds.getFeedUrl('board', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a board', () => {
      const value = {
        root: 'https://example.com/forum/index.php',
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=atom;board=11'

      expect(smf.feeds.getFeedUrl('board', value, 'atom')).toBe(expected)
    })

    it('should build the posts feed under a forum URL without a script name', () => {
      const value = { root: 'https://example.com/forum' }
      const expected = 'https://example.com/forum?action=.xml;type=rss2'

      expect(smf.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should drop the trailing slash of a forum URL', () => {
      const value = { root: 'https://example.com/forum/' }
      const expected = 'https://example.com/forum?action=.xml;type=rss2'

      expect(smf.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should encode an ampersand in a board', () => {
      const value = {
        root: 'https://example.com/forum/index.php',
        board: '1&x=2',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=1%26x=2'

      expect(smf.feeds.getFeedUrl('board', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the board feed without a board', () => {
      const value = { root: 'https://example.com/forum/index.php' }

      expect(smf.feeds.getFeedUrl('board', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for the board feed without a forum URL', () => {
      const value = { board: '11' }

      expect(smf.feeds.getFeedUrl('board', value, 'rss')).toBeUndefined()
    })

    it('should return undefined for the posts feed without a forum URL', () => {
      const value = {}

      expect(smf.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a board with its hint', () => {
      const value = {
        root: 'https://example.com/forum/index.php',
        board: '11',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/forum/index.php?action=.xml;type=atom;board=11',
        hint: { key: 'smf:board', format: 'atom' },
      }

      expect(smf.feeds.getFeedEntry('board', value, 'atom')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build under the forum URL given over the origin of the page', () => {
      const value = 'https://example.com/forum/index.php?board=11.0'
      const params = {
        root: 'https://example.com/forum/index.php',
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=11'
      const pageFeeds = smf.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('board', params, 'rss')).toBe(expected)
    })

    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(smf.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a board feed over http', () => {
      const value = 'http://example.com/forum/index.php?action=.xml;type=rss2;board=11'

      expect(getMainFeedUrl(value, [smf])).toBeUndefined()
    })
  })
})
