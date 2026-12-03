import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { phpbb } from './phpbb.js'

const feedValues: Array<string> = [
  'https://example.com/feed.php',
  'https://example.com/feed.php?t=42',
  'https://example.com/forum/feed.php?f=7',
  'https://example.com/feed.php?mode=news',
  'https://example.com/feed.php?mode=topics',
  'https://example.com/feed.php?mode=topics_active',
  'https://example.com/feed.php?mode=forums',
]

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'board', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/community/',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/viewforum.php?f=12',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
  [
    'https://example.com/community/viewforum.php?f=12abc',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'], script: 'viewforum.php' },
  ],
  [
    'https://example.com/community/viewtopic.php?f=12&t=345',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12', topicId: '345' },
  ],
  [
    'https://example.com/community/viewtopic.php?t=345',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], topicId: '345' },
  ],
  [
    'https://example.com/community/viewtopic.php?f=12&p=678',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
  [
    'https://example.com/community/viewtopic.php?p=678',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/viewtopic.php?t=345abc',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/memberlist.php',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'], script: 'memberlist.php' },
  ],
  [
    'https://example.com/community/app.php/help/faq',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'], script: 'app.php' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/community/VIEWFORUM.PHP?f=12',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
  [
    'https://example.com/community/viewforum.php?F=12',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
  [
    'https://example.com/community/viewtopic.php?T=345',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], topicId: '345' },
  ],
]

describe('phpbb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(phpbb.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
      }
      const expected = 'https://example.com/feed.php?t=42'

      expect(phpbb.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic under a base with a board path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        topicId: '42',
      }
      const expected = 'https://example.com/forum/feed.php?t=42'

      expect(phpbb.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should return undefined for the topic feed without a topic id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(phpbb.feeds.getFeedUrl('topic', { values: value })).toBeUndefined()
    })

    it('should return undefined for the topic feed without a host', () => {
      const value = { topicId: '42' }

      expect(phpbb.feeds.getFeedUrl('topic', { values: value })).toBeUndefined()
    })

    it('should return undefined for the topic feed of a topic id that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42abc',
      }

      expect(phpbb.feeds.getFeedUrl('topic', { values: value })).toBeUndefined()
    })

    it('should build the feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '7',
      }
      const expected = 'https://example.com/feed.php?f=7'

      expect(phpbb.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should return undefined for the forum feed without a forum id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(phpbb.feeds.getFeedUrl('forum', { values: value })).toBeUndefined()
    })

    it('should return undefined for the forum feed of a forum id that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: 'general',
      }

      expect(phpbb.feeds.getFeedUrl('forum', { values: value })).toBeUndefined()
    })

    it('should build the site feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed.php'

      expect(phpbb.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['community'],
      }
      const expected = 'http://example.org/community/feed.php'

      expect(phpbb.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(phpbb.feeds.getFeedUrl('site', { values: value })).toBeUndefined()
    })

    it('should build the news feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed.php?mode=news'

      expect(phpbb.feeds.getFeedUrl('news', { values: value })).toBe(expected)
    })

    it('should build the new topics feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed.php?mode=topics'

      expect(phpbb.feeds.getFeedUrl('new-topics', { values: value })).toBe(expected)
    })

    it('should build the active topics feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed.php?mode=topics_active'

      expect(phpbb.feeds.getFeedUrl('active-topics', { values: value })).toBe(expected)
    })

    it('should build the forums feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed.php?mode=forums'

      expect(phpbb.feeds.getFeedUrl('forums', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a topic with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed.php?t=42',
        hint: { key: 'phpbb:topic' },
      }

      expect(phpbb.feeds.getFeedEntry('topic', { values: value })).toEqual(expected)
    })

    it('should return the active topics feed with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/feed.php?mode=topics_active',
        hint: { key: 'phpbb:active-topics' },
      }

      expect(phpbb.feeds.getFeedEntry('active-topics', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the site feed at the origin of a page', () => {
      const value = 'https://example.com/viewtopic.php?f=7&t=42'
      const expected = 'https://example.com/feed.php'
      const pageFeeds = phpbb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('site')).toBe(expected)
    })

    it('should build the topic feed at the origin of a page', () => {
      const value = 'https://example.com/viewtopic.php?f=7&t=42'
      const params = { topicId: '42' }
      const expected = 'https://example.com/feed.php?t=42'
      const pageFeeds = phpbb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('topic', { values: params })).toBe(expected)
    })

    it('should build the forum feed under a base passed for a page', () => {
      const value = 'https://example.com/community/viewforum.php?f=7'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['community'],
        forumId: '7',
      }
      const expected = 'https://example.com/community/feed.php?f=7'
      const pageFeeds = phpbb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/feed.php'

      expect(getMainFeedUrl(value, [phpbb])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = phpbb.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it('should read a topic page under the base given', () => {
      const value = 'http://www.example.com/community/viewtopic.php?t=345'
      const options = { base: '/community' }
      const expected = {
        scheme: 'http',
        host: 'www.example.com',
        base: ['community'],
        topicId: '345',
      }
      const page = phpbb.pages.readUrl(value, options)

      expect(page?.values).toEqual(expected)
    })

    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'
      const options = { isAnyHost: true }

      expect(phpbb.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a page read on no host', () => {
      const value = 'https://example.com/community/viewtopic.php?t=345'

      expect(phpbb.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/community/Viewforum.php?f=12'
      const options = { isAnyHost: true }
      const page = phpbb.pages.readUrl(value, options)

      expect(page?.key).toBe('forum')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const options = { isAnyHost: true }
        const page: UrlMatch<string, UrlRow> | undefined = phpbb.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
