import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { hatenaAntenna } from './hatenaAntenna.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://a.hatena.ne.jp/alice/rss', { key: 'hatena-antenna:antenna' }],
  ['https://a.hatena.ne.jp/alice/rss', { key: 'hatena-antenna:antenna' }],
  ['http://a.hatena.ne.jp/alice/rss?gid=12345', { key: 'hatena-antenna:group' }],
  ['https://a.hatena.ne.jp/alice/rss?gid=12345', { key: 'hatena-antenna:group' }],
  ['http://a.hatena.ne.jp/alice/rss?gid=null', { key: 'hatena-antenna:group' }],
]

const pageCases: Array<PageCase> = [
  ['https://a.hatena.ne.jp/alice/', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/Alice-Smith/', 'antenna', { username: 'Alice-Smith' }],
  ['https://a.hatena.ne.jp/alice/simple', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/alice/?of=20', 'antenna', { username: 'alice' }],
  ['http://a.hatena.ne.jp/alice/rss', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/alice/?gid=', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/alice/?gid=390986', 'group', { username: 'alice', groupId: '390986' }],
  ['https://a.hatena.ne.jp/alice/?gid=null', 'group', { username: 'alice', groupId: 'null' }],
  [
    'https://a.hatena.ne.jp/alice/simple?gid=390986',
    'group',
    { username: 'alice', groupId: '390986' },
  ],
  ['http://a.hatena.ne.jp/alice/rss?gid=390986', 'group', { username: 'alice', groupId: '390986' }],
  ['https://a.hatena.ne.jp/alice/?gid=441421', 'group', { username: 'alice', groupId: '441421' }],
  ['https://a.hatena.ne.jp/alice/?gid=441420', 'group', { username: 'alice', groupId: '441420' }],
  [
    'https://a.hatena.ne.jp/alice/?gid=99999999',
    'group',
    { username: 'alice', groupId: '99999999' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://a.hatena.ne.jp/',
  'https://a.hatena.ne.jp/robots.txt',
  'https://b.hatena.ne.jp/alice/',
  'https://example.com/alice/',
  'not-a-url',
]

describe('hatenaAntenna', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = hatenaAntenna.feeds.readUrl(value)

      expect(hatenaAntenna.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an antenna page', () => {
      const value = 'https://a.hatena.ne.jp/alice/'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://a.hatena.ne.jp/alice/?gid=12345'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the simple view', () => {
      const value = 'https://a.hatena.ne.jp/alice/simple'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path without a user', () => {
      const value = 'https://a.hatena.ne.jp/rss'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below an antenna feed', () => {
      const value = 'https://a.hatena.ne.jp/alice/rss/extra'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss path on another Hatena host', () => {
      const value = 'https://b.hatena.ne.jp/alice/rss'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a username with a hyphen', () => {
      const value = 'http://a.hatena.ne.jp/Alice-Smith/rss'
      const expected: FeedHint = { key: 'hatena-antenna:antenna' }

      expect(hatenaAntenna.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a first segment that is a file of the site', () => {
      const value = 'https://a.hatena.ne.jp/robots.txt/rss'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = 'http://a.hatena.ne.jp/1alice/rss?gid=12345'

      expect(hatenaAntenna.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the antenna feed of a user over http', () => {
      const value = { username: 'alice' }
      const expected = 'http://a.hatena.ne.jp/alice/rss'

      expect(hatenaAntenna.feeds.getFeedUrl('antenna', { values: value })).toBe(expected)
    })

    it('should return undefined for the antenna feed without a username', () => {
      const value = {}

      expect(hatenaAntenna.feeds.getFeedUrl('antenna', { values: value })).toBeUndefined()
    })

    it('should build the feed of a group over http', () => {
      const value = {
        username: 'alice',
        groupId: '12345',
      }
      const expected = 'http://a.hatena.ne.jp/alice/rss?gid=12345'

      expect(hatenaAntenna.feeds.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the feed of the ungrouped pages', () => {
      const value = {
        username: 'alice',
        groupId: 'null',
      }
      const expected = 'http://a.hatena.ne.jp/alice/rss?gid=null'

      expect(hatenaAntenna.feeds.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should return undefined for the group feed without a group id', () => {
      const value = { username: 'alice' }

      expect(hatenaAntenna.feeds.getFeedUrl('group', { values: value })).toBeUndefined()
    })

    it('should return undefined for the antenna feed of a file of the site', () => {
      const value = { username: 'robots.txt' }

      expect(hatenaAntenna.feeds.getFeedUrl('antenna', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the antenna feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'http://a.hatena.ne.jp/alice/rss',
        hint: { key: 'hatena-antenna:antenna' },
      }

      expect(hatenaAntenna.feeds.getFeedEntry('antenna', { values: value })).toEqual(expected)
    })

    it('should return the feed of a group with its hint', () => {
      const value = {
        username: 'alice',
        groupId: '12345',
      }
      const expected: FeedEntry = {
        uri: 'http://a.hatena.ne.jp/alice/rss?gid=12345',
        hint: { key: 'hatena-antenna:group' },
      }

      expect(hatenaAntenna.feeds.getFeedEntry('group', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep an antenna feed already on its main URL', () => {
      const value = 'http://a.hatena.ne.jp/alice/rss'

      expect(getMainFeedUrl(value, [hatenaAntenna])).toBe(value)
    })

    it('should keep a group feed already on its main URL', () => {
      const value = 'http://a.hatena.ne.jp/alice/rss?gid=12345'

      expect(getMainFeedUrl(value, [hatenaAntenna])).toBe(value)
    })

    it('should return undefined for an antenna page', () => {
      const value = 'http://a.hatena.ne.jp/alice/'

      expect(getMainFeedUrl(value, [hatenaAntenna])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = hatenaAntenna.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hatenaAntenna.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word', () => {
      const value = 'https://a.hatena.ne.jp/alice/?Gid=390986'
      const page = hatenaAntenna.pages.readUrl(value)

      expect(page?.key).toBe('group')
      expect(page?.values).toEqual({ username: 'alice', groupId: '390986' })
    })
  })
})
