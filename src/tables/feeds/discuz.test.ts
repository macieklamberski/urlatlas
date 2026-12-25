import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { discuz, discuzLegacy } from './discuz.js'

const feedValues: Array<string> = [
  'https://example.com/forum.php?mod=rss',
  'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0',
  'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0',
  'https://example.com/home.php?mod=rss&uid=120506',
  'https://example.com/rss.php?auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum-22-1.html',
]

describe('discuz', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(discuz.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        boardId: '22',
      }
      const expected = 'https://example.com/forum.php?mod=rss&fid=22&auth=0'

      expect(discuz.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a board under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        boardId: '22',
      }
      const expected = 'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0'

      expect(discuz.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/forum.php?mod=rss'

      expect(discuz.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/forum.php?mod=rss'

      expect(discuz.getFeedUrl('site', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a board with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        boardId: '22',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/forum.php?mod=rss&fid=22&auth=0',
        hint: { key: 'discuz:board' },
      }

      expect(discuz.getFeedEntry('board', { values: value })).toEqual(expected)
    })

    it('should return the feed of a site with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/forum.php?mod=rss',
        hint: { key: 'discuz:site' },
      }

      expect(discuz.getFeedEntry('site', { values: value })).toEqual(expected)
    })

    it('should return the feed of a blog with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        userId: '120506',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/home.php?mod=rss&uid=120506',
        hint: { key: 'discuz:blog' },
      }

      expect(discuz.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forum-22-1.html'
      const expected = 'https://example.com/forum.php?mod=rss'
      const pageFeeds = discuz.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })

    it('should build the board feed under a root passed for a page', () => {
      const value = 'https://example.com/forum/forum-22-1.html'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        boardId: '22',
      }
      const expected = 'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0'
      const pageFeeds = discuz.forSite(value)

      expect(pageFeeds?.getFeedUrl('board', { values: params })).toBe(expected)
    })
  })
})

describe('discuzLegacy', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(discuzLegacy.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        boardId: '22',
      }
      const expected = 'https://example.com/rss.php?fid=22&auth=0'

      expect(discuzLegacy.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a board under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        boardId: '22',
      }
      const expected = 'https://example.com/forum/rss.php?fid=22&auth=0'

      expect(discuzLegacy.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.php?auth=0'

      expect(discuzLegacy.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/rss.php?auth=0'

      expect(discuzLegacy.getFeedUrl('site', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a board with the hint of the platform', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        boardId: '22',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss.php?fid=22&auth=0',
        hint: { key: 'discuz:board' },
      }

      expect(discuzLegacy.getFeedEntry('board', { values: value })).toEqual(expected)
    })

    it('should return the feed of a site with the hint of the platform', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss.php?auth=0',
        hint: { key: 'discuz:site' },
      }

      expect(discuzLegacy.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forum-22-1.html'
      const expected = 'https://example.com/rss.php?auth=0'
      const pageFeeds = discuzLegacy.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })
  })
})
