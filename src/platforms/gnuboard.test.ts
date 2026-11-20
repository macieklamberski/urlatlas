import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { gnuboard } from './gnuboard.js'

const feedValues: Array<string> = [
  'https://example.com/bbs/rss.php?bo_table=notice',
  'https://example.com/g4/bbs/rss.php?bo_table=notice',
]

describe('gnuboard', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(gnuboard.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a board under a root', () => {
      const value = {
        root: 'https://www.example.com',
        board: 'notice',
      }
      const expected = 'https://www.example.com/bbs/rss.php?bo_table=notice'

      expect(gnuboard.feeds.getFeedUrl('board', value)).toBe(expected)
    })

    it('should build the feed of a board under a root with a base path', () => {
      const value = {
        root: 'http://example.org/g4',
        board: 'column_man',
      }
      const expected = 'http://example.org/g4/bbs/rss.php?bo_table=column_man'

      expect(gnuboard.feeds.getFeedUrl('board', value)).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        root: 'https://example.com/',
        board: 'notice',
      }
      const expected = 'https://example.com/bbs/rss.php?bo_table=notice'

      expect(gnuboard.feeds.getFeedUrl('board', value)).toBe(expected)
    })

    it('should encode an ampersand in a board name', () => {
      const value = {
        root: 'https://example.com',
        board: 'free&notice',
      }
      const expected = 'https://example.com/bbs/rss.php?bo_table=free%26notice'

      expect(gnuboard.feeds.getFeedUrl('board', value)).toBe(expected)
    })

    it('should return undefined for the board feed without a root', () => {
      const value = { board: 'notice' }

      expect(gnuboard.feeds.getFeedUrl('board', value)).toBeUndefined()
    })

    it('should return undefined for the board feed without a board', () => {
      const value = { root: 'https://example.com' }

      expect(gnuboard.feeds.getFeedUrl('board', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a board with its hint', () => {
      const value = {
        root: 'https://example.com',
        board: 'notice',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/bbs/rss.php?bo_table=notice',
        hint: { key: 'gnuboard:board' },
      }

      expect(gnuboard.feeds.getFeedEntry('board', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the feed at the origin of a board page', () => {
      const value = 'https://example.com/bbs/board.php?bo_table=notice'
      const expected = 'https://example.com/bbs/rss.php?bo_table=notice'
      const feedUrl = gnuboard.feeds.forUrl(value)?.getFeedUrl('board', { board: 'notice' })

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/bbs/board.php?bo_table=notice'
      const expected = 'http://example.org/bbs/rss.php?bo_table=notice'
      const feedUrl = gnuboard.feeds.forUrl(value)?.getFeedUrl('board', { board: 'notice' })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the board feed without a board', () => {
      const value = 'https://example.com/'
      const feedUrl = gnuboard.feeds.forUrl(value)?.getFeedUrl('board', {})

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a board feed over http', () => {
      const value = 'http://example.com/bbs/rss.php?bo_table=notice'

      expect(getMainFeedUrl(value, [gnuboard])).toBeUndefined()
    })
  })
})
