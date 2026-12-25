import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { listed } from './listed.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://listed.to/@alice/feed.rss', { key: 'listed:blog' }],
  ['http://listed.to/@alice/feed.rss', { key: 'listed:blog' }],
  ['https://listed.to/@alice/feed', { key: 'listed:blog' }],
  ['https://listed.to/authors/12345/feed', { key: 'listed:blog' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.listed.to/@alice/feed.rss', { key: 'listed:blog' }],
  ['https://www.listed.to/authors/12345/feed', { key: 'listed:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://listed.to/@alice/feed', 'https://listed.to/@alice/feed.rss'],
  ['http://listed.to/@alice/feed.rss', 'http://listed.to/@alice/feed.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed.rss'],
]

const feedLeftAloneUrls = ['https://listed.to/@alice/feed.rss/', 'https://listed.to/@alice/feed/']

describe('listed', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(listed, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://listed.to/@alice'

      expect(listed.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://listed.to/@alice/12345/hello-world'

      expect(listed.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ prefix', () => {
      const value = 'https://listed.to/alice/feed.rss'

      expect(listed.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an author path without the feed segment', () => {
      const value = 'https://listed.to/authors/12345'

      expect(listed.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/@alice/feed.rss'

      expect(listed.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(listed, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://listed.to/@alice/feed.rss'

      expect(listed.getFeedUrl('blog', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://listed.to/@alice/feed.rss',
        hint: { key: 'listed:blog' },
      }

      expect(listed.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the blog feed under feed.rss and under feed', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed'],
        hint: { key: 'listed:blog' },
      }

      expect(listed.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })

    it('should leave out the author feed, a row of its own, when the author id is known', () => {
      const value = {
        username: 'alice',
        id: '12345',
      }
      const expected: FeedSpellings = {
        uri: ['https://listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed'],
        hint: { key: 'listed:blog' },
      }

      expect(listed.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })

    it('should return the author feed from the author id alone', () => {
      const value = { id: '12345' }
      const expected: FeedEntry = {
        uri: 'https://listed.to/authors/12345/feed',
        hint: { key: 'listed:blog' },
      }

      expect(listed.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(listed.getMainFeedUrl(value)).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(listed, [value, expected], false)
    })

    it('should keep an author feed, which names no username, on its own main URL', () => {
      const value = 'https://listed.to/authors/12345/feed'

      expect(listed.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a blog feed with a trailing slash', () => {
      const value = 'https://listed.to/@alice/feed/'

      expect(listed.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/@alice/feed'

      expect(listed.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(listed, [value, expected], true)
      })
    })
  })
})
