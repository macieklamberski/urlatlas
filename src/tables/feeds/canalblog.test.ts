import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { canalblog } from './canalblog.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.canalblog.com/rss', { key: 'canalblog:posts' }],
  ['http://alice.canalblog.com/rss', { key: 'canalblog:posts' }],
  ['http://survols.canalblog.com/rss.xml', { key: 'canalblog:posts' }],
  ['https://helau.canalblog.com/rss.xml', { key: 'canalblog:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.canalblog.com/rss/', { key: 'canalblog:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://survols.canalblog.com/rss.xml', 'http://survols.canalblog.com/rss'],
  ['https://helau.canalblog.com/rss.xml', 'https://helau.canalblog.com/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://alice.canalblog.com/rss/', 'https://alice.canalblog.com/rss'],
]

describe('canalblog', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(canalblog, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alice.canalblog.com/archives/2024/05/19/12345678.html'

      expect(canalblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below the feed', () => {
      const value = 'https://alice.canalblog.com/rss/extra'

      expect(canalblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'https://www.canalblog.com/rss'

      expect(canalblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex', () => {
      const value = 'https://canalblog.com/rss'

      expect(canalblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on a nested subdomain', () => {
      const value = 'https://a.alice.canalblog.com/rss'

      expect(canalblog.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on another host', () => {
      const value = 'https://example.com/rss'

      expect(canalblog.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(canalblog, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a blog', () => {
      const value = 'https://alice.canalblog.com/archives/2024/05/19/12345678.html'
      const expected = 'https://alice.canalblog.com/rss'
      const pageFeeds = canalblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alice.canalblog.com/'
      const expected = 'http://alice.canalblog.com/rss'
      const pageFeeds = canalblog.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the posts feed of a blog with its hint', () => {
      const value = 'https://alice.canalblog.com/'
      const expected: FeedEntry = {
        uri: 'https://alice.canalblog.com/rss',
        hint: { key: 'canalblog:posts' },
      }
      const pageFeeds = canalblog.forSite(value)

      expect(pageFeeds?.getFeedEntry('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(canalblog, [value, expected], false)
    })

    it('should keep a posts feed over https', () => {
      const value = 'https://alice.canalblog.com/rss'

      expect(canalblog.getMainFeedUrl(value)).toBe(value)
    })

    it('should keep a posts feed over http', () => {
      const value = 'http://alice.canalblog.com/rss'

      expect(canalblog.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for the feed path on the www host', () => {
      const value = 'http://www.canalblog.com/rss'

      expect(canalblog.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should drop www in front of a blog under http', () => {
      const value = 'http://www.alice.canalblog.com/rss'
      const expected = 'http://alice.canalblog.com/rss'

      expect(canalblog.getMainFeedUrl(value)).toBe(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(canalblog, [value, expected], true)
      })
    })
  })
})
