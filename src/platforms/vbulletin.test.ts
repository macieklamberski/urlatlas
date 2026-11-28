import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { vbulletin, vbulletinLegacy } from './vbulletin.js'

const feedValues: Array<string> = [
  'https://example.com/external?type=rss2',
  'https://example.com/forum/external?type=rss2&nodeid=12',
  'https://example.com/forum/external?nodeid=12&type=rss2',
  'https://example.com/external.php?type=RSS2',
  'https://example.com/forum/external.php?type=RSS2&forumids=12',
  'https://example.com/forum/external.php?forumids=12&type=RSS2',
  'https://example.com/forum/forumdisplay.php?f=12',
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
      const expected = 'https://example.com/external?nodeid=12&type=rss2'

      expect(vbulletin.feeds.getFeedUrl('forum', value)).toBe(expected)
    })

    it('should build the feed of a forum under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '12',
      }
      const expected = 'https://example.com/forum/external?nodeid=12&type=rss2'

      expect(vbulletin.feeds.getFeedUrl('forum', value)).toBe(expected)
    })

    it('should return undefined for the forum feed without a forum id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(vbulletin.feeds.getFeedUrl('forum', value)).toBeUndefined()
    })

    it('should return undefined for the forum feed without a host', () => {
      const value = { forumId: '12' }

      expect(vbulletin.feeds.getFeedUrl('forum', value)).toBeUndefined()
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/external?type=rss2'

      expect(vbulletin.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/external?type=rss2'

      expect(vbulletin.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(vbulletin.feeds.getFeedUrl('site', value)).toBeUndefined()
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
        uri: 'https://example.com/external?nodeid=12&type=rss2',
        hint: { key: 'vbulletin:forum' },
      }

      expect(vbulletin.feeds.getFeedEntry('forum', value)).toEqual(expected)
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

      expect(vbulletin.feeds.getFeedEntry('site', value)).toEqual(expected)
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
      const expected = 'https://example.com/forum/external?nodeid=12&type=rss2'
      const pageFeeds = vbulletin.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', params)).toBe(expected)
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
      const expected = 'https://example.com/external.php?forumids=12&type=RSS2'

      expect(vbulletinLegacy.feeds.getFeedUrl('forum', value)).toBe(expected)
    })

    it('should build the feed of a forum under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '12',
      }
      const expected = 'https://example.com/forum/external.php?forumids=12&type=RSS2'

      expect(vbulletinLegacy.feeds.getFeedUrl('forum', value)).toBe(expected)
    })

    it('should return undefined for the forum feed without a forum id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(vbulletinLegacy.feeds.getFeedUrl('forum', value)).toBeUndefined()
    })

    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/external.php?type=RSS2'

      expect(vbulletinLegacy.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/external.php?type=RSS2'

      expect(vbulletinLegacy.feeds.getFeedUrl('site', value)).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(vbulletinLegacy.feeds.getFeedUrl('site', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a forum with the hint of the platform', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '12',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/external.php?forumids=12&type=RSS2',
        hint: { key: 'vbulletin:forum' },
      }

      expect(vbulletinLegacy.feeds.getFeedEntry('forum', value)).toEqual(expected)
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

      expect(vbulletinLegacy.feeds.getFeedEntry('site', value)).toEqual(expected)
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
})
