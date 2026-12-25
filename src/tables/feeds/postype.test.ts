import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedSpellings } from '../../types.js'
import { postype } from './postype.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.postype.com/@example/rss', { key: 'postype:posts' }],
  ['http://www.postype.com/@example/rss', { key: 'postype:posts' }],
  ['https://example.postype.com/rss', { key: 'postype:posts' }],
  ['http://example.postype.com/rss', { key: 'postype:posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://postype.com/@example/rss', { key: 'postype:posts' }],
  ['https://www.postype.com/@example/rss/', { key: 'postype:posts' }],
  ['https://example.postype.com/rss/', { key: 'postype:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://www.postype.com/@example/rss', 'http://www.postype.com/@example/rss'],
  ['https://example.postype.com/rss', 'https://www.postype.com/@example/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://postype.com/@example/rss', 'https://www.postype.com/@example/rss'],
  ['https://www.postype.com/@example/rss/', 'https://www.postype.com/@example/rss'],
  ['https://www.postype.com/@example/rss/', 'https://www.postype.com/@example/rss'],
  ['http://example.postype.com/rss/', 'http://www.postype.com/@example/rss'],
]

describe('postype', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(postype, [value, expected], false)
    })

    it('should return undefined for a channel page', () => {
      const value = 'https://www.postype.com/@example'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://www.postype.com/@example/post/23216701'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home of a channel subdomain', () => {
      const value = 'https://example.postype.com/'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host without a channel', () => {
      const value = 'https://www.postype.com/rss'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain without a channel', () => {
      const value = 'https://postype.com/rss'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path without the at sign', () => {
      const value = 'https://www.postype.com/example/rss'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path on a channel subdomain', () => {
      const value = 'https://example.postype.com/@example/rss'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://a.b.postype.com/rss'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a channel feed path on another host', () => {
      const value = 'https://example.com/@example/rss'

      expect(postype.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(postype, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of a channel', () => {
      const value = { channel: 'example' }
      const expected = 'https://www.postype.com/@example/rss'

      expect(postype.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should build the posts feed on the channel subdomain a page is on', () => {
      const value = 'https://example.postype.com/'
      const expected = 'https://example.postype.com/rss'
      const pageFeeds = postype.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http channel subdomain', () => {
      const value = 'http://example.postype.com/'
      const expected = 'http://example.postype.com/rss'
      const pageFeeds = postype.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should build the posts feed on www.postype.com for a channel given on a subdomain page', () => {
      const value = 'https://example.postype.com/'
      const params = { channel: 'example' }
      const expected = 'https://www.postype.com/@example/rss'
      const pageFeeds = postype.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the channel feed and its subdomain spelling without a page', () => {
      const value = { channel: 'example' }
      const expected: FeedSpellings = {
        uri: ['https://www.postype.com/@example/rss', 'https://example.postype.com/rss'],
        hint: { key: 'postype:posts' },
      }

      expect(postype.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })

    it('should add the feed of the channel subdomain a page is on', () => {
      const value = 'https://example.postype.com/'
      const params = { channel: 'example' }
      const expected: FeedSpellings = {
        uri: ['https://www.postype.com/@example/rss', 'https://example.postype.com/rss'],
        hint: { key: 'postype:posts' },
      }
      const pageFeeds = postype.forSite(value)

      expect(pageFeeds?.getFeedSpellings('posts', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(postype, [value, expected], false)
    })

    it('should return undefined for a channel feed path on another host', () => {
      const value = 'http://example.com/@example/rss'

      expect(postype.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(postype, [value, expected], true)
      })
    })
  })
})
