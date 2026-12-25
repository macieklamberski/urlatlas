import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { hackernews } from './hackernews.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://news.ycombinator.com/rss', { key: 'hackernews:front' }],
  ['http://news.ycombinator.com/rss', { key: 'hackernews:front' }],
  ['https://news.ycombinator.com/showrss', { key: 'hackernews:show' }],
  ['http://news.ycombinator.com/showrss', { key: 'hackernews:show' }],
  ['https://news.ycombinator.com/bigrss', { key: 'hackernews:front-full' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://news.ycombinator.com/rss', 'http://news.ycombinator.com/rss'],
  ['http://news.ycombinator.com/showrss', 'http://news.ycombinator.com/showrss'],
  ['http://news.ycombinator.com/bigrss', 'http://news.ycombinator.com/bigrss'],
]

const feedLeftAloneUrls = [
  'http://news.ycombinator.com/bigrss/',
  'http://news.ycombinator.com/show',
]

describe('hackernews', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(hackernews, [value, expected], false)
    })

    it('should return undefined for the Show HN page', () => {
      const value = 'https://news.ycombinator.com/show'

      expect(hackernews.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the front page', () => {
      const value = 'https://news.ycombinator.com/'

      expect(hackernews.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a feed', () => {
      const value = 'https://news.ycombinator.com/rss/extra'

      expect(hackernews.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path no row lists', () => {
      const value = 'https://news.ycombinator.com/askrss'

      expect(hackernews.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex', () => {
      const value = 'https://ycombinator.com/rss'

      expect(hackernews.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(hackernews.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the front page feed', () => {
      const expected = 'https://news.ycombinator.com/rss'

      expect(hackernews.getFeedUrl('front')).toBe(expected)
    })

    it('should build the Show HN feed', () => {
      const expected = 'https://news.ycombinator.com/showrss'

      expect(hackernews.getFeedUrl('show')).toBe(expected)
    })

    it('should build the full front page feed', () => {
      const expected = 'https://news.ycombinator.com/bigrss'

      expect(hackernews.getFeedUrl('front-full')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the full front page feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://news.ycombinator.com/bigrss',
        hint: { key: 'hackernews:front-full' },
      }

      expect(hackernews.getFeedEntry('front-full')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(hackernews, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(hackernews.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
