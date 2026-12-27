import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { bangumi } from './bangumi.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bgm.tv/feed/user/alice/interests', { key: 'bangumi:collections' }],
  ['https://bangumi.tv/feed/user/alice/interests', { key: 'bangumi:collections' }],
  ['https://bgm.tv/feed/user/alice/timeline', { key: 'bangumi:timeline' }],
  ['https://bangumi.tv/feed/user/alice/timeline', { key: 'bangumi:timeline' }],
  ['https://bgm.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['http://bgm.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['https://bangumi.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['https://bgm.tv/feed/blog/anime', { key: 'bangumi:blog-category' }],
  ['https://bangumi.tv/feed/blog/anime', { key: 'bangumi:blog-category' }],
]

describe('bangumi', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bangumi, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://bgm.tv/user/alice'

      expect(bangumi.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path without a feed name', () => {
      const value = 'https://bgm.tv/feed/user/alice'

      expect(bangumi.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the API host', () => {
      const value = 'https://api.bgm.tv/feed/blog/all'

      expect(bangumi.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed/blog/all'

      expect(bangumi.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'bgm.tv',
      }
      const expected = 'https://bgm.tv/feed/blog/all'

      expect(bangumi.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the blog feed on bgm.tv without a host', () => {
      const value = {}
      const expected = 'https://bgm.tv/feed/blog/all'

      expect(bangumi.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build a blog category feed on bgm.tv for a page on bangumi.tv', () => {
      const value = 'https://bangumi.tv/'
      const params = { category: 'anime' }
      const expected = 'https://bgm.tv/feed/blog/anime'
      const feedUrl = bangumi.forSite(value)?.getFeedUrl('blog-category', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the collections feed on the host of a user page', () => {
      const value = 'https://bgm.tv/user/alice'
      const params = { username: 'alice' }
      const expected = 'https://bgm.tv/feed/user/alice/interests'
      const feedUrl = bangumi.forSite(value)?.getFeedUrl('collections', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the timeline feed on bgm.tv for a page on bangumi.tv', () => {
      const value = 'https://bangumi.tv/user/alice'
      const params = { username: 'alice' }
      const expected = 'https://bgm.tv/feed/user/alice/timeline'
      const feedUrl = bangumi.forSite(value)?.getFeedUrl('timeline', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the blog feed over http for a page over http', () => {
      const value = 'http://bangumi.tv/'
      const expected = 'http://bgm.tv/feed/blog/all'
      const feedUrl = bangumi.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should return the blog feed with its hint', () => {
      const value = 'https://bgm.tv/'
      const expected: FeedEntry = {
        uri: 'https://bgm.tv/feed/blog/all',
        hint: { key: 'bangumi:blog' },
      }
      const feedEntry = bangumi.forSite(value)?.getFeedEntry('blog')

      expect(feedEntry).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return the bgm.tv URL for a timeline feed on bangumi.tv', () => {
      const value = 'https://bangumi.tv/feed/user/alice/timeline'
      const expected = 'https://bgm.tv/feed/user/alice/timeline'

      expect(bangumi.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return the bgm.tv URL for a blog category feed on bangumi.tv', () => {
      const value = 'https://bangumi.tv/feed/blog/anime'
      const expected = 'https://bgm.tv/feed/blog/anime'

      expect(bangumi.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep the scheme of a blog feed over http', () => {
      const value = 'http://bgm.tv/feed/blog/all'
      const expected = 'http://bgm.tv/feed/blog/all'

      expect(bangumi.getMainFeedUrl(value)).toBe(expected)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://bgm.tv/user/alice'

      expect(bangumi.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
