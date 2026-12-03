import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { fluxbb } from './fluxbb.js'

const feedValues: Array<string> = [
  'https://example.com/extern.php?action=feed&type=atom',
  'https://example.com/extern.php?action=feed&type=rss',
  'https://example.com/forum/extern.php?action=feed&fid=3&type=atom',
  'https://example.com/extern.php?action=feed&tid=7&type=atom',
  'https://example.com/forum/extern.php?action=feed&fid=3&type=rss',
  'https://example.com/extern.php?action=feed&tid=7&type=rss',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forums/viewforum.php?id=3',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com', base: ['forums'] },
  ],
  [
    'https://example.com/viewtopic.php?id=42',
    'topic',
    { topicId: '42', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forums/viewforum.php',
    'board',
    { script: 'viewforum.php', scheme: 'https', host: 'example.com', base: ['forums'] },
  ],
  [
    'https://example.com/forums/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.com', base: ['forums'] },
  ],
  ['https://example.org/', 'board', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.com/viewforum.php?id=1%26type%3DRSS',
    'forum',
    { forumId: '1&type=RSS', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.org/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/viewforum.php?id=3',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/viewtopic.php?id=7520',
    'topic',
    { topicId: '7520', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/forums/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.org', base: ['forums'] },
  ],
  [
    'https://example.org/forums/index.PHP',
    'board',
    { script: 'index.PHP', scheme: 'https', host: 'example.org', base: ['forums'] },
  ],
  [
    'https://example.org/forums',
    'board',
    { scheme: 'https', host: 'example.org', base: ['forums'] },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/Viewforum.php?id=3',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/Viewtopic.php?id=7520',
    'topic',
    { topicId: '7520', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('fluxbb', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(fluxbb.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '3',
      }
      const expected = 'https://example.com/extern.php?action=feed&fid=3&type=atom'

      expect(fluxbb.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the feed of a forum under a base with a board path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
        forumId: '3',
      }
      const expected = 'https://example.com/forum/extern.php?action=feed&fid=3&type=atom'

      expect(fluxbb.feeds.getFeedUrl('forum', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of a forum', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '3',
      }
      const expected = 'https://example.com/extern.php?action=feed&fid=3&type=rss'

      expect(fluxbb.feeds.getFeedUrl('forum', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the forum feed without a forum id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(fluxbb.feeds.getFeedUrl('forum', { values: value })).toBeUndefined()
    })

    it('should return undefined for the forum feed without a host', () => {
      const value = { forumId: '3' }

      expect(fluxbb.feeds.getFeedUrl('forum', { values: value })).toBeUndefined()
    })

    it('should build the feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '7',
      }
      const expected = 'https://example.com/extern.php?action=feed&tid=7&type=atom'

      expect(fluxbb.feeds.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should build the RSS feed of a topic', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        topicId: '7',
      }
      const expected = 'https://example.com/extern.php?action=feed&tid=7&type=rss'

      expect(fluxbb.feeds.getFeedUrl('topic', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the topic feed without a topic id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(fluxbb.feeds.getFeedUrl('topic', { values: value })).toBeUndefined()
    })

    it('should build the RSS posts feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/extern.php?action=feed&type=rss'

      expect(fluxbb.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a board', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/extern.php?action=feed&type=atom'

      expect(fluxbb.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['forum'],
      }
      const expected = 'http://example.org/forum/extern.php?action=feed&type=atom'

      expect(fluxbb.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should return undefined for the posts feed without a host', () => {
      const value = {}

      expect(fluxbb.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS posts feed with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/extern.php?action=feed&type=rss',
        hint: {
          key: 'fluxbb:posts',
          format: 'rss',
        },
      }

      expect(fluxbb.feeds.getFeedEntry('posts', { values: value, format: 'rss' })).toEqual(expected)
    })

    it('should return the feed of a forum with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        forumId: '3',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/extern.php?action=feed&fid=3&type=atom',
        hint: { key: 'fluxbb:forum' },
      }

      expect(fluxbb.feeds.getFeedEntry('forum', { values: value })).toEqual(expected)
    })

    it('should read the RSS feed of a topic as the topic feed on any host', () => {
      const value = 'https://example.com/extern.php?action=feed&tid=7&type=rss'
      const options = { isAnyHost: true }
      const feed = fluxbb.feeds.readUrl(value, options)

      expect(feed?.key).toBe('topic')
      expect(feed?.row.format).toBe('rss')
    })
  })

  describe('forSite', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.com/viewforum.php?id=3'
      const expected = 'https://example.com/extern.php?action=feed&type=rss'
      const pageFeeds = fluxbb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the forum feed at the origin of a page', () => {
      const value = 'https://example.com/viewforum.php?id=3'
      const params = { forumId: '3' }
      const expected = 'https://example.com/extern.php?action=feed&fid=3&type=atom'
      const pageFeeds = fluxbb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('forum', { values: params })).toBe(expected)
    })

    it('should build the posts feed under a base passed for a page', () => {
      const value = 'https://example.com/forum/viewtopic.php?id=7'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['forum'],
      }
      const expected = 'https://example.com/forum/extern.php?action=feed&type=atom'
      const pageFeeds = fluxbb.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/extern.php?action=feed&type=atom'

      expect(getMainFeedUrl(value, [fluxbb])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = fluxbb.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(fluxbb.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/forums/Viewforum.php?id=3'
      const options = { isAnyHost: true }
      const page = fluxbb.pages.readUrl(value, options)

      expect(page?.key).toBe('forum')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          const options = { isAnyHost: true }
          const page: UrlMatch<string, UrlRow> | undefined = fluxbb.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
