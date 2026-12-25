import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { vbulletin, vbulletinLegacy } from './vbulletin.js'

const feedValues: Array<string> = [
  'https://example.com/external?type=rss2',
  'https://example.com/forum/external?type=rss2&nodeid=12',
  'https://example.com/forum/external?type=rss2&nodeid=12',
  'https://example.com/external.php?type=RSS2',
  'https://example.com/forum/external.php?type=RSS2&forumids=12',
  'https://example.com/forum/external.php?type=RSS2&forumids=12',
  'https://example.com/blog_external.php?type=RSS2',
  'https://example.com/forum/blog_external.php?type=RSS2&bloguserid=23198',
  'https://example.com/forum/forumdisplay.php?f=12',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/forumdisplay.php?f=12',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forumdisplay.php?12-General-Chat',
    'forum',
    { forumId: '12', title: 'General-Chat', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forumdisplay.php?12',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forumdisplay.php?12&page=2',
    'forum',
    { forumId: '12', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/blog.php?u=13386',
    'blog',
    { userId: '13386', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?23198-decensored',
    'blog',
    {
      userId: '23198',
      title: 'decensored',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/blog.php?23198',
    'blog',
    { userId: '23198', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/blog.php/8938-UR4UBQ',
    'blog',
    { userId: '8938', title: 'UR4UBQ', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php/8938?blogcategoryid=-1',
    'blog',
    { userId: '8938', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog_external.php?type=RSS2&bloguserid=23198',
    'blog',
    { userId: '23198', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?userid=10504',
    'blog',
    { userId: '10504', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?10504-neal/page2',
    'blog',
    {
      userId: '10504',
      title: 'neal',
      page: 'page2',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/forum/blog.php/10504-neal/page2',
    'blog',
    {
      userId: '10504',
      title: 'neal',
      page: 'page2',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/forum/blog.php?b=9456',
    'script',
    { entryId: '9456', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php?bt=77',
    'script',
    { commentId: '77', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog.php',
    'blogs',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/blog_external.php?type=RSS2',
    'blogs',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/clientscript/vbulletin-core.js?v=420',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/js/header-rollup-563.js',
    'rollup',
    { version: '563', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/js/header-rollup.js?c=1a2b',
    'rollup',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/showthread.php?t=1',
    'script',
    {
      script: 'showthread.php',
      threadId: '1',
      scheme: 'https',
      host: 'example.com',
      base: ['forum'],
    },
  ],
  [
    'https://example.com/forum/other-gps-systems.html',
    'script',
    { page: 'other-gps-systems.html', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forumdisplay.php?f=general',
    'script',
    { script: 'forumdisplay.php', scheme: 'https', host: 'example.com' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forumdisplay.php?F=28',
    'forum',
    { forumId: '28', scheme: 'https', host: 'example.com' },
  ],
]

describe('vbulletin', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(vbulletin.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '12',
      }
      const expected = 'https://example.com/external?type=rss2&nodeid=12'

      expect(vbulletin.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '12',
      }
      const expected = 'https://example.com/forum/external?type=rss2&nodeid=12'

      expect(vbulletin.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/external?type=rss2'

      expect(vbulletin.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/external?type=rss2'

      expect(vbulletin.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a forum with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '12',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/external?type=rss2&nodeid=12',
        hint: { key: 'vbulletin:forum' },
      }

      expect(vbulletin.feeds.getFeedEntry('forum', { values: value })).toEqual(expected)
    })

    it('should return the feed of a site with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/external?type=rss2',
        hint: { key: 'vbulletin:site' },
      }

      expect(vbulletin.feeds.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forum/general-discussion'
      const expected = 'https://example.com/external?type=rss2'
      const pageFeeds = vbulletin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })

    it('should build the forum feed under a root passed for a page', () => {
      const value = 'https://example.com/forum/general-discussion'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '12',
      }
      const expected = 'https://example.com/forum/external?type=rss2&nodeid=12'
      const pageFeeds = vbulletin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [vbulletin, vbulletinLegacy])).toBeUndefined()
    })
  })
})

describe('vbulletinLegacy', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(vbulletinLegacy.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '12',
      }
      const expected = 'https://example.com/external.php?type=RSS2&forumids=12'

      expect(vbulletinLegacy.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '12',
      }
      const expected = 'https://example.com/forum/external.php?type=RSS2&forumids=12'

      expect(vbulletinLegacy.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/external.php?type=RSS2'

      expect(vbulletinLegacy.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/external.php?type=RSS2'

      expect(vbulletinLegacy.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })
  })

  describe('getFeedUrl for a blog', () => {
    it('should build the feed of the blog a friendly URL names', () => {
      const value = 'https://example.com/forum/blog.php?23198-decensored'
      const page = vbulletinLegacy.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.com/forum/blog_external.php?type=RSS2&bloguserid=23198'

      expect(vbulletinLegacy.feeds.getFeedUrl('blog', { values: page?.values ?? {} })).toBe(
        expected,
      )
    })

    it('should build the feed of every blog on the forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum/blog_external.php?type=RSS2'

      expect(vbulletinLegacy.feeds.getFeedUrl('blogs', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a blog with the hint of the platform', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        userId: '23198',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/blog_external.php?type=RSS2&bloguserid=23198',
        hint: { key: 'vbulletin:blog' },
      }

      expect(vbulletinLegacy.feeds.getFeedEntry('blog', { values: value })).toEqual(expected)
    })

    it('should return the feed of a forum with the hint of the platform', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '12',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/external.php?type=RSS2&forumids=12',
        hint: { key: 'vbulletin:forum' },
      }

      expect(vbulletinLegacy.feeds.getFeedEntry('forum', { values: value })).toEqual(expected)
    })

    it('should return the feed of a site with the hint of the platform', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/external.php?type=RSS2',
        hint: { key: 'vbulletin:site' },
      }

      expect(vbulletinLegacy.feeds.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forumdisplay.php?f=12'
      const expected = 'https://example.com/external.php?type=RSS2'
      const pageFeeds = vbulletinLegacy.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(vbulletinLegacy.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should build the forum feed of a friendly forum URL', () => {
      const value = 'https://example.com/forum/forumdisplay.php?12-General-Chat'
      const options = { isAnyHost: true }
      const page = vbulletinLegacy.pages.readUrl(value, options)
      const expected = 'https://example.com/forum/external.php?type=RSS2&forumids=12'

      expect(vbulletinLegacy.feeds.getFeedUrl('forum', { values: page?.values ?? {} })).toBe(
        expected,
      )
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          expectRead(vbulletinLegacy.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
