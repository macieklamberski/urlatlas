import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { hatenaAntenna } from './hatenaAntenna.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['http://a.hatena.ne.jp/alice/rss', { key: 'hatena-antenna:antenna' }],
  ['https://a.hatena.ne.jp/alice/rss', { key: 'hatena-antenna:antenna' }],
  ['http://a.hatena.ne.jp/alice/rss?gid=12345', { key: 'hatena-antenna:group' }],
  ['https://a.hatena.ne.jp/alice/rss?gid=12345', { key: 'hatena-antenna:group' }],
  ['http://a.hatena.ne.jp/alice/rss?gid=null', { key: 'hatena-antenna:group' }],
]

describe('hatenaAntenna', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hatenaAntenna, [value, expected], false)
    })

    it('should return undefined for an antenna page', () => {
      const value = 'https://a.hatena.ne.jp/alice/'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://a.hatena.ne.jp/alice/?gid=12345'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the simple view', () => {
      const value = 'https://a.hatena.ne.jp/alice/simple'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path without a user', () => {
      const value = 'https://a.hatena.ne.jp/rss'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below an antenna feed', () => {
      const value = 'https://a.hatena.ne.jp/alice/rss/extra'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an rss path on another Hatena host', () => {
      const value = 'https://b.hatena.ne.jp/alice/rss'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return the hint of a username with a hyphen', () => {
      const value = 'http://a.hatena.ne.jp/Alice-Smith/rss'
      const expected: FeedHint = { key: 'hatena-antenna:antenna' }

      expect(hatenaAntenna.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a first segment that is a file of the site', () => {
      const value = 'https://a.hatena.ne.jp/robots.txt/rss'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a username that starts with a digit', () => {
      const value = 'http://a.hatena.ne.jp/1alice/rss?gid=12345'

      expect(hatenaAntenna.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the antenna feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://a.hatena.ne.jp/alice/rss'

      expect(hatenaAntenna.getFeedUrl('antenna', { values: value })).toBe(expected)
    })

    it('should build the feed of a group', () => {
      const value = {
        username: 'alice',
        groupId: '12345',
      }
      const expected = 'https://a.hatena.ne.jp/alice/rss?gid=12345'

      expect(hatenaAntenna.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should build the feed of the ungrouped pages', () => {
      const value = {
        username: 'alice',
        groupId: 'null',
      }
      const expected = 'https://a.hatena.ne.jp/alice/rss?gid=null'

      expect(hatenaAntenna.getFeedUrl('group', { values: value })).toBe(expected)
    })

    it('should return undefined for the antenna feed of a file of the site', () => {
      const value = { username: 'robots.txt' }

      expect(hatenaAntenna.getFeedUrl('antenna', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the antenna feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://a.hatena.ne.jp/alice/rss',
        hint: { key: 'hatena-antenna:antenna' },
      }

      expect(hatenaAntenna.getFeedEntry('antenna', { values: value })).toEqual(expected)
    })

    it('should return the feed of a group with its hint', () => {
      const value = {
        username: 'alice',
        groupId: '12345',
      }
      const expected: FeedEntry = {
        uri: 'https://a.hatena.ne.jp/alice/rss?gid=12345',
        hint: { key: 'hatena-antenna:group' },
      }

      expect(hatenaAntenna.getFeedEntry('group', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep an antenna feed already on its main URL', () => {
      const value = 'http://a.hatena.ne.jp/alice/rss'

      expect(hatenaAntenna.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a group feed already on its main URL', () => {
      const value = 'http://a.hatena.ne.jp/alice/rss?gid=12345'

      expect(hatenaAntenna.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for an antenna page', () => {
      const value = 'http://a.hatena.ne.jp/alice/'

      expect(hatenaAntenna.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
