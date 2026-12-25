import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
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

describe('vbulletin', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(vbulletin.getFeedHint(value)).toBeUndefined()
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

      expect(vbulletin.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '12',
      }
      const expected = 'https://example.com/forum/external?type=rss2&nodeid=12'

      expect(vbulletin.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/external?type=rss2'

      expect(vbulletin.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/external?type=rss2'

      expect(vbulletin.getFeedUrl('site', { values: value })).toBe(expected)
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

      expect(vbulletin.getFeedEntry('forum', { values: value })).toEqual(expected)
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

      expect(vbulletin.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forum/general-discussion'
      const expected = 'https://example.com/external?type=rss2'
      const pageFeeds = vbulletin.forSite(value)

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
      const pageFeeds = vbulletin.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params })).toBe(expected)
    })
  })
})

describe('vbulletinLegacy', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(vbulletinLegacy.getFeedHint(value)).toBeUndefined()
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

      expect(vbulletinLegacy.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '12',
      }
      const expected = 'https://example.com/forum/external.php?type=RSS2&forumids=12'

      expect(vbulletinLegacy.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/external.php?type=RSS2'

      expect(vbulletinLegacy.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/external.php?type=RSS2'

      expect(vbulletinLegacy.getFeedUrl('site', { values: value })).toBe(expected)
    })
  })

  describe('getFeedUrl for a blog', () => {
    it('should build the feed of every blog on the forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum/blog_external.php?type=RSS2'

      expect(vbulletinLegacy.getFeedUrl('blogs', { values: value })).toBe(expected)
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

      expect(vbulletinLegacy.getFeedEntry('blog', { values: value })).toEqual(expected)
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

      expect(vbulletinLegacy.getFeedEntry('forum', { values: value })).toEqual(expected)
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

      expect(vbulletinLegacy.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/forumdisplay.php?f=12'
      const expected = 'https://example.com/external.php?type=RSS2'
      const pageFeeds = vbulletinLegacy.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })
  })
})
