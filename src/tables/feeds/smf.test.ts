import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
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
      expect(smf.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a board page', () => {
      const value = 'https://example.com/forum/index.php?board=11.0'

      expect(smf.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed under a forum URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2'

      expect(smf.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed under a forum URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=atom'

      expect(smf.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=11'

      expect(smf.getFeedUrl('board', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=atom;board=11'

      expect(smf.getFeedUrl('board', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed under a forum URL without a script name', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum?action=.xml;type=rss2'

      expect(smf.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should drop the trailing slash of a forum URL', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum?action=.xml;type=rss2'

      expect(smf.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a board with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/forum/index.php?action=.xml;type=atom;board=11',
        hint: { key: 'smf:board', format: 'atom' },
      }

      expect(smf.getFeedEntry('board', { values: value, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build under the forum URL given over the origin of the page', () => {
      const value = 'https://example.com/forum/index.php?board=11.0'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum', 'index.php'],
        board: '11',
      }
      const expected = 'https://example.com/forum/index.php?action=.xml;type=rss2;board=11'
      const pageFeeds = smf.forSite(value)

      expect(pageFeeds?.getFeedUrl('board', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a board feed over http', () => {
      const value = 'http://example.com/forum/index.php?action=.xml;type=rss2;board=11'

      expect(smf.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
