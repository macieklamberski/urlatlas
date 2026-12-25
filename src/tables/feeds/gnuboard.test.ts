import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { gnuboard } from './gnuboard.js'

const feedValues: Array<string> = [
  'https://example.com/bbs/rss.php?bo_table=notice',
  'https://example.com/g4/bbs/rss.php?bo_table=notice',
]

describe('gnuboard', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(gnuboard.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a board under a root', () => {
      const value = {
        scheme: 'https',
        host: 'www.example.com',
        board: 'notice',
      }
      const expected = 'https://www.example.com/bbs/rss.php?bo_table=notice'

      expect(gnuboard.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a board under a base', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['g4'],
        board: 'column_man',
      }
      const expected = 'http://example.org/g4/bbs/rss.php?bo_table=column_man'

      expect(gnuboard.getFeedUrl('board', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a board with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        board: 'notice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/bbs/rss.php?bo_table=notice',
        hint: { key: 'gnuboard:board' },
      }

      expect(gnuboard.getFeedEntry('board', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a board page', () => {
      const value = 'https://example.com/bbs/board.php?bo_table=notice'
      const expected = 'https://example.com/bbs/rss.php?bo_table=notice'
      const feedUrl = gnuboard.forSite(value)?.getFeedUrl('board', { values: { board: 'notice' } })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/bbs/board.php?bo_table=notice'
      const expected = 'http://example.org/bbs/rss.php?bo_table=notice'
      const feedUrl = gnuboard.forSite(value)?.getFeedUrl('board', { values: { board: 'notice' } })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a board feed over http', () => {
      const value = 'http://example.com/bbs/rss.php?bo_table=notice'

      expect(gnuboard.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
