import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { discuz, discuzLegacy } from './discuz.js'

const feedValues: Array<string> = [
  'https://example.com/forum.php?mod=rss',
  'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0',
  'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0',
  'https://example.com/rss.php?auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum-22-1.html',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/forum.php?mod=forumdisplay&fid=22',
    'board',
    { script: 'forum.php', boardId: '22', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/bbs/forumdisplay.php?fid=22&page=2',
    'board',
    {
      script: 'forumdisplay.php',
      boardId: '22',
      scheme: 'https',
      host: 'example.com',
      base: ['bbs'],
    },
  ],
  [
    'https://example.com/bbs/?fid=22',
    'board',
    { boardId: '22', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/forum-22-1.html',
    'board',
    { boardId: '22', rest: '1.html', scheme: 'https', host: 'example.com' },
  ],
  [
    'http://example.org/bbs/forum-22-3.html',
    'board',
    { boardId: '22', rest: '3.html', scheme: 'http', host: 'example.org', base: ['bbs'] },
  ],
  [
    'https://example.com/bbs/archiver/fid-22.html',
    'board',
    { boardId: '22', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/bbs/archiver/?fid-22.html',
    'board',
    { boardId: '22', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  ['http://example.com/archiver/', 'site', { scheme: 'http', host: 'example.com' }],
  [
    'https://example.com/bbs/archiver/?tid-5.html',
    'site',
    { scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/forum.php?fid=all',
    'site',
    { script: 'forum.php', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/thread-5-1-1.html',
    'site',
    { page: 'thread-5-1-1.html', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/bbs/', 'site', { scheme: 'https', host: 'example.com', base: ['bbs'] }],
  ['https://example.com/bbs', 'site', { scheme: 'https', host: 'example.com', base: ['bbs'] }],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
]

describe('discuz', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(discuz.feeds.getFeedHint(value)).toBeUndefined()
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

      expect(discuz.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a board under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        boardId: '22',
      }
      const expected = 'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0'

      expect(discuz.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should return undefined for the board feed without a board id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(discuz.feeds.getFeedUrl('board', { values: value })).toBeUndefined()
    })

    it('should return undefined for the board feed without a host', () => {
      const value = { boardId: '22' }

      expect(discuz.feeds.getFeedUrl('board', { values: value })).toBeUndefined()
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/forum.php?mod=rss'

      expect(discuz.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/forum.php?mod=rss'

      expect(discuz.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(discuz.feeds.getFeedUrl('site', { values: value })).toBeUndefined()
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

      expect(discuz.feeds.getFeedEntry('board', { values: value })).toEqual(expected)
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

      expect(discuz.feeds.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forum-22-1.html'
      const expected = 'https://example.com/forum.php?mod=rss'
      const pageFeeds = discuz.feeds.forSite(value)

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
      const pageFeeds = discuz.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('board', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [discuz, discuzLegacy])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(discuz.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should return undefined for a page without any host', () => {
      const value = 'https://example.com/forum-22-1.html'

      expect(discuz.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/forum.php?mod=forumdisplay&Fid=22'
      const options = { isAnyHost: true }
      const page = discuz.pages.readUrl(value, options)

      expect(page?.key).toBe('board')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})

describe('discuzLegacy', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(discuzLegacy.feeds.getFeedHint(value)).toBeUndefined()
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

      expect(discuzLegacy.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should build the feed of a board under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        boardId: '22',
      }
      const expected = 'https://example.com/forum/rss.php?fid=22&auth=0'

      expect(discuzLegacy.feeds.getFeedUrl('board', { values: value })).toBe(expected)
    })

    it('should return undefined for the board feed without a board id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(discuzLegacy.feeds.getFeedUrl('board', { values: value })).toBeUndefined()
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.php?auth=0'

      expect(discuzLegacy.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/rss.php?auth=0'

      expect(discuzLegacy.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(discuzLegacy.feeds.getFeedUrl('site', { values: value })).toBeUndefined()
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

      expect(discuzLegacy.feeds.getFeedEntry('board', { values: value })).toEqual(expected)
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

      expect(discuzLegacy.feeds.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forum-22-1.html'
      const expected = 'https://example.com/rss.php?auth=0'
      const pageFeeds = discuzLegacy.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })
  })

  describe('pages', () => {
    it('should read a board page as the board page of Discuz! X', () => {
      const value = 'https://example.com/bbs/forum-22-1.html'
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = discuzLegacy.pages.readUrl(value, options)

      expect(page?.key).toBe('board')
      expect(page?.values).toEqual(discuz.pages.readUrl(value, options)?.values)
    })
  })
})
