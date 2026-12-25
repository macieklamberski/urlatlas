import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { devto } from './devto.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://dev.to/feed', { key: 'devto:community' }],
  ['http://dev.to/feed', { key: 'devto:community' }],
  ['https://dev.to/rss', { key: 'devto:community' }],
  ['https://dev.to/feed.rss', { key: 'devto:community' }],
  ['https://dev.to/feed/latest', { key: 'devto:latest' }],
  ['https://dev.to/feed/latest.rss', { key: 'devto:latest' }],
  ['https://dev.to/feed/tag/log4j2', { key: 'devto:tag' }],
  ['https://dev.to/feed/tag/log4j2.rss', { key: 'devto:tag' }],
  ['https://dev.to/feed/carol', { key: 'devto:posts' }],
  ['https://dev.to/feed/carol.rss', { key: 'devto:posts' }],
  ['http://dev.to/feed/carol', { key: 'devto:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://dev.to/feed/', { key: 'devto:community' }],
  ['https://www.dev.to/feed', { key: 'devto:community' }],
  ['https://dev.to/feed/latest/', { key: 'devto:latest' }],
  ['https://dev.to/feed/tag/log4j2/', { key: 'devto:tag' }],
  ['https://dev.to/feed/dave/', { key: 'devto:posts' }],
  ['https://www.dev.to/feed/carol', { key: 'devto:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://dev.to/rss', 'https://dev.to/feed'],
  ['https://dev.to/feed.rss', 'https://dev.to/feed'],
  ['https://dev.to/feed/latest.rss', 'https://dev.to/feed/latest'],
  ['https://dev.to/feed/tag/log4j2.rss', 'https://dev.to/feed/tag/log4j2'],
  ['https://dev.to/feed/carol.rss', 'https://dev.to/feed/carol'],
  ['http://dev.to/feed', 'http://dev.to/feed'],
  ['http://dev.to/feed/carol', 'http://dev.to/feed/carol'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.dev.to/feed', 'https://dev.to/feed'],
  ['https://www.dev.to/feed/carol', 'https://dev.to/feed/carol'],
]

describe('devto', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(devto, [value, expected], false)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://dev.to/carol'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article page', () => {
      const value = 'https://dev.to/carol/some-article-1n45'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://dev.to/t/log4j2'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the homepage', () => {
      const value = 'https://dev.to/'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user feed', () => {
      const value = 'https://dev.to/feed/carol/extra'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path under /rss', () => {
      const value = 'https://dev.to/rss/carol'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed/carol'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file name in place of the owner', () => {
      const value = 'https://dev.to/feed/robots.txt'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed with its route in another letter case', () => {
      const value = 'https://dev.to/Feed/Tag/hash'

      expect(devto.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(devto, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the community feed', () => {
      const expected = 'https://dev.to/feed'

      expect(devto.getFeedUrl('community')).toBe(expected)
    })

    it('should build the latest feed', () => {
      const expected = 'https://dev.to/feed/latest'

      expect(devto.getFeedUrl('latest')).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'log4j2' }
      const expected = 'https://dev.to/feed/tag/log4j2'

      expect(devto.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the posts feed of an owner', () => {
      const value = { owner: 'carol' }
      const expected = 'https://dev.to/feed/carol'

      expect(devto.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed of a file name in place of the owner', () => {
      const value = { owner: 'robots.txt' }

      expect(devto.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a tag with its hint', () => {
      const value = { tag: 'log4j2' }
      const expected: FeedEntry = {
        uri: 'https://dev.to/feed/tag/log4j2',
        hint: { key: 'devto:tag' },
      }

      expect(devto.getFeedEntry('tag', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the community feed at /feed, /rss and /feed.rss', () => {
      const expected: FeedSpellings = {
        uri: ['https://dev.to/feed', 'https://dev.to/rss', 'https://dev.to/feed.rss'],
        hint: { key: 'devto:community' },
      }

      expect(devto.getFeedSpellings('community')).toEqual(expected)
    })

    it('should return the posts feed of an owner with and without .rss', () => {
      const value = { owner: 'carol' }
      const expected: FeedSpellings = {
        uri: ['https://dev.to/feed/carol', 'https://dev.to/feed/carol.rss'],
        hint: { key: 'devto:posts' },
      }

      expect(devto.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(devto, [value, expected], false)
    })

    it('should return undefined for a tag feed with a capitalized route', () => {
      const value = 'https://dev.to/Feed/Tag/hash'

      expect(devto.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://dev.to/carol'

      expect(devto.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a file name in place of the owner on the www host', () => {
      const value = 'https://www.dev.to/feed/robots.txt'

      expect(devto.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(devto, [value, expected], true)
      })
    })
  })
})
