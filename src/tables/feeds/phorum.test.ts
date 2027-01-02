import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { phorum } from './phorum.js'

type PhorumKey = Parameters<typeof phorum.getFeedUrl>[0]

const feedKeyCases: Array<[string, Exclude<PhorumKey, 'forum-replies'>]> = [
  ['https://example.com/forum/feed.php?0', 'site'],
  ['https://example.com/forum/feed.php?5', 'forum'],
  ['https://example.com/forum/feed.php?5,1204', 'thread'],
  ['https://example.com/forum/feed.php?0,type=rss', 'site'],
  ['https://example.com/forum/feed.php?5,type=rss', 'forum'],
  ['https://example.com/forum/feed.php?5,1204,type=rss', 'thread'],
  ['https://example.com/forum/feed.php?5%2C1204%2Ctype=rss', 'thread'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/forum/feed.php?5,1204,type=rss',
    'https://example.com/forum/feed.php?5,1204,type=rss',
  ],
  ['https://example.com/forum/feed.php?0', 'https://example.com/forum/feed.php?0,type=rss'],
  ['https://example.com/forum/feed.php?5', 'https://example.com/forum/feed.php?5,type=rss'],
  [
    'https://example.com/forum/feed.php?5,1204',
    'https://example.com/forum/feed.php?5,1204,type=rss',
  ],
]

const feedBuildCases: Array<[PhorumKey, UrlValues, string]> = [
  [
    'site',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
    'https://example.com/forum/feed.php?0,type=rss',
  ],
  [
    'forum',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
    'https://example.com/forum/feed.php?5,type=rss',
  ],
  [
    'forum-replies',
    { forumId: '5', scheme: 'https', host: 'example.com', base: ['forum'] },
    'https://example.com/forum/feed.php?5,replies=1,type=rss',
  ],
  [
    'thread',
    { forumId: '5', threadId: '1204', scheme: 'https', host: 'example.com', base: ['forum'] },
    'https://example.com/forum/feed.php?5,1204,type=rss',
  ],
]

describe('phorum', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(phorum.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = phorum.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it('should return undefined for the script with no forum', () => {
      const value = 'https://example.com/forum/feed.php'
      const options = { isAnyHost: true }

      expect(phorum.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a forum feed in Atom', () => {
      const value = 'https://example.com/forum/feed.php?5,type=atom'
      const options = { isAnyHost: true }

      expect(phorum.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a forum feed with the replies', () => {
      const value = 'https://example.com/forum/feed.php?5,replies=1,type=rss'
      const options = { isAnyHost: true }

      expect(phorum.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(phorum.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(phorum.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
