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
  'https://example.com/home.php?mod=rss&uid=120506',
  'https://example.com/rss.php?auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum-22-1.html',
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/forum.php?mod=forumdisplay&fid=22',
    'board',
    {
      boardId: '22',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/bbs/forumdisplay.php?fid=22&page=2',
    'board',
    {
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
  [
    'https://example.com/home.php?mod=space&uid=120506',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/bbs/home.php?mod=space&uid=120506&do=blog&view=me&from=space',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/bbs/home.php?mod=rss&uid=120506',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com', base: ['bbs'] },
  ],
  [
    'https://example.com/space-uid-120506.html',
    'blog',
    { userId: '120506', scheme: 'https', host: 'example.com' },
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
    { script: 'forum.php', fid: 'all', scheme: 'https', host: 'example.com' },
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

    it('should build the feed of the blog a member page names', () => {
      const value = 'https://example.com/bbs/space-uid-120506.html'
      const page = discuz.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.com/bbs/home.php?mod=rss&uid=120506'

      expect(discuz.feeds.getFeedUrl('blog', { values: page?.values ?? {} })).toBe(expected)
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

      expect(discuz.feeds.getFeedEntry('blog', { values: value })).toEqual(expected)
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

    it('should drop the signed key of a feed from its page', () => {
      const value = 'https://example.com/forum.php?mod=rss&fid=22&auth=abc123'
      const expected = 'https://example.com/forum.php?mod=forumdisplay&fid=22'

      expect(discuz.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it('should drop the signed key of a feed from its page on an older version', () => {
      const value = 'https://example.com/rss.php?fid=22&auth=abc123'
      const expected = 'https://example.com/forumdisplay.php?fid=22'

      expect(discuzLegacy.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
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
