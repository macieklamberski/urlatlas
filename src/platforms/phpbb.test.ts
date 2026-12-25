import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { phpbb, phpbbLegacy } from './phpbb.js'

const feedValues: Array<string> = [
  'https://example.com/feed.php',
  'https://example.com/feed.php?t=42',
  'https://example.com/forum/feed.php?f=7',
  'https://example.com/feed.php?mode=news',
  'https://example.com/feed.php?mode=topics',
  'https://example.com/feed.php?mode=topics_active',
  'https://example.com/feed.php?mode=forums',
]

const legacyFeedValues: Array<string> = [
  'https://example.com/rss.php',
  'https://example.com/forum/rss.php?f=7',
  'https://example.com/forum/rss.php?f=7&t=1',
  'https://example.com/forum/rss.php?t=42',
  'https://example.com/forum/rss.php?p=678',
]

// The forum feeds of RSS Feed 2.2.4, whose `t=1` is a flag.
const flaggedFeedValues: Array<string> = [
  'https://example.com/forum/rss.php?f=7&t=1',
  'https://example.com/forum/rss.php?atom&f=7&t=1',
]

// A feed URL of phpBB 2 and the page it is the feed of.
const legacyFeedPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/rss.php?t=42',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['forum'], topicId: '42' },
  ],
  [
    'https://example.com/forum/rss.php?p=678',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['forum'], postId: '678' },
  ],
  [
    'https://example.com/forum/rss.php?f=7',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['forum'], forumId: '7' },
  ],
  [
    'https://example.com/forum/rss.php?f=7&t=1',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['forum'], forumId: '7', flag: '1' },
  ],
  [
    'https://example.com/forum/rss.php?atom&t=1&f=7',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['forum'], forumId: '7', flag: '1' },
  ],
  [
    'https://example.com/forum/rss.php',
    'board',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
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
    'https://example.com/community/feed.php?f=12&t=345',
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
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12', postId: '678' },
  ],
  [
    'https://example.com/community/viewtopic.php?p=678',
    'topic',
    { postId: '678', scheme: 'https', host: 'example.com', base: ['community'] },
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
    { scheme: 'https', host: 'example.com', base: ['community'] },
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

// A feed URL read on any host, its hint and its main URL.
const anyHostFeedCases: Array<[url: string, hint: FeedHint, mainUrl: string]> = [
  [
    'https://example.com/forum/feed.php?t=42',
    { key: 'phpbb:topic' },
    'https://example.com/forum/feed.php?t=42',
  ],
  [
    'https://example.com/forum/app.php/feed/topic/42',
    { key: 'phpbb:topic' },
    'https://example.com/forum/feed.php?t=42',
  ],
  [
    'https://example.com/forum/feed.php?f=7',
    { key: 'phpbb:forum' },
    'https://example.com/forum/feed.php?f=7',
  ],
  [
    'https://example.com/forum/app.php/feed/forum/7',
    { key: 'phpbb:forum' },
    'https://example.com/forum/feed.php?f=7',
  ],
  [
    'https://example.com/forum/feed.php',
    { key: 'phpbb:site' },
    'https://example.com/forum/feed.php',
  ],
  [
    'https://example.com/forum/app.php/feed',
    { key: 'phpbb:site' },
    'https://example.com/forum/feed.php',
  ],
  [
    'https://example.com/forum/feed.php?mode=news',
    { key: 'phpbb:news' },
    'https://example.com/forum/feed.php?mode=news',
  ],
  [
    'https://example.com/forum/app.php/feed/news',
    { key: 'phpbb:news' },
    'https://example.com/forum/feed.php?mode=news',
  ],
  [
    'https://example.com/forum/feed.php?mode=topics',
    { key: 'phpbb:new-topics' },
    'https://example.com/forum/feed.php?mode=topics',
  ],
  [
    'https://example.com/forum/app.php/feed/topics',
    { key: 'phpbb:new-topics' },
    'https://example.com/forum/feed.php?mode=topics',
  ],
  [
    'https://example.com/forum/feed.php?mode=topics_active',
    { key: 'phpbb:active-topics' },
    'https://example.com/forum/feed.php?mode=topics_active',
  ],
  [
    'https://example.com/forum/app.php/feed/topics_active',
    { key: 'phpbb:active-topics' },
    'https://example.com/forum/feed.php?mode=topics_active',
  ],
  [
    'https://example.com/forum/feed.php?mode=forums',
    { key: 'phpbb:forums' },
    'https://example.com/forum/feed.php?mode=forums',
  ],
  [
    'https://example.com/forum/app.php/feed/forums',
    { key: 'phpbb:forums' },
    'https://example.com/forum/feed.php?mode=forums',
  ],
  [
    'https://example.com/app.php/feed/topic/42',
    { key: 'phpbb:topic' },
    'https://example.com/feed.php?t=42',
  ],
]

describe('phpbb', () => {
  describe('getFeedHint', () => {
    it.each(anyHostFeedCases)('should return the hint of %s on any host', (value, expected) => {
      expect(phpbb.feeds.getFeedHint(value, { isAnyHost: true })).toEqual(expected)
    })

    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(phpbb.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it('should return undefined for a feed path under another script', () => {
      const value = 'https://example.com/forum/index.php/feed/topic/42'

      expect(phpbb.feeds.readUrl(value, { isAnyHost: true })).toBeUndefined()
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

  describe('getFeedSpellings', () => {
    it('should return the feed.php spelling of the site feed alone', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected: FeedSpellings = {
        uri: 'https://example.com/forum/feed.php',
        hint: { key: 'phpbb:site' },
      }

      expect(phpbb.feeds.getFeedSpellings('site', { values: value })).toEqual(expected)
    })

    it('should return the feed.php spelling of a topic feed alone on a page', () => {
      const value = 'https://example.com/viewtopic.php?t=42'
      const params = { topicId: '42' }
      const expected: FeedSpellings = {
        uri: 'https://example.com/feed.php?t=42',
        hint: { key: 'phpbb:topic' },
      }
      const pageFeeds = phpbb.feeds.forSite(value)

      expect(pageFeeds?.getFeedSpellings('topic', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(anyHostFeedCases)(
      'should write the main URL of %s on any host',
      (value, _hint, expected) => {
        expect(phpbb.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
      },
    )

    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/feed.php'

      expect(getMainFeedUrl(value, [phpbb])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(phpbb.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should build the board from the read of a feed under app.php', () => {
      const value = 'https://example.com/app.php/feed'
      const expected = 'https://example.com'
      const values = phpbb.pages.readUrl(value, { isAnyHost: true })?.values ?? {}

      expect(phpbb.pages.buildUrl('board', values)).toBe(expected)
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
        expectRead(phpbb.pages, [value, key, params], true, { isAnyHost: true })
      })
    })
  })
})

describe('phpbbLegacy', () => {
  describe('getFeedHint', () => {
    it.each(legacyFeedValues)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(phpbbLegacy.feeds.getFeedHint(value)).toBeUndefined()
      },
    )

    it.each(flaggedFeedValues)('should read %s as the feed of a forum', (value) => {
      const expected: FeedHint = { key: 'phpbb:forum' }

      expect(phpbbLegacy.feeds.getFeedHint(value, { isAnyHost: true })).toEqual(expected)
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
      }
      const expected = 'https://example.com/rss.php?t=42'

      expect(phpbbLegacy.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of the topic a post is in', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        postId: '678',
      }
      const expected = 'https://example.com/rss.php?p=678'

      expect(phpbbLegacy.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of a topic from its id when a post is named too', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '42',
        postId: '678',
      }
      const expected = 'https://example.com/rss.php?t=42'

      expect(phpbbLegacy.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '7',
      }
      const expected = 'https://example.com/forum/rss.php?f=7'

      expect(phpbbLegacy.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum with its flag', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '7',
        flag: '1',
      }
      const expected = 'https://example.com/rss.php?f=7&t=1'

      expect(phpbbLegacy.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a board over http', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/rss.php'

      expect(phpbbLegacy.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a forum with the hint of the platform', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '7',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss.php?f=7',
        hint: { key: 'phpbb:forum' },
      }

      expect(phpbbLegacy.feeds.getFeedEntry('forum', { values: value })).toEqual(expected)
    })
  })

  describe('pages', () => {
    it.each(legacyFeedPageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(phpbbLegacy.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should write the forum page as the main URL of its flagged feed', () => {
      const value = 'https://example.com/forum/rss.php?f=7&t=1'
      const expected = 'https://example.com/forum/viewforum.php?f=7'

      expect(phpbbLegacy.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it('should write the topic page as the main URL of its feed', () => {
      const value = 'https://example.com/forum/rss.php?t=42'
      const expected = 'https://example.com/forum/viewtopic.php?t=42'

      expect(phpbbLegacy.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })
  })
})
