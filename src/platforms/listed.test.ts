import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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
  ['http://listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed.rss'],
]

const feedLeftAloneUrls = ['https://listed.to/@alice/feed.rss/', 'https://listed.to/@alice/feed/']

const pageCases: Array<PageCase> = [
  ['https://listed.to/@writer', 'blog', { username: 'writer' }],
  ['https://listed.to/@Listed', 'blog', { username: 'Listed' }],
  ['https://listed.to/@Listed/some-post-slug', 'blog', { username: 'Listed' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.listed.to/@user', 'blog', { username: 'user' }],
]

const refusedPageValues: Array<string> = [
  'https://listed.to/',
  'https://example.com/',
  'https://listed.to',
  'https://example.com',
  'https://listed.to/about',
  'not-a-url',
]

describe('listed', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = listed.feeds.readUrl(value)

      expect(listed.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://listed.to/@alice'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://listed.to/@alice/12345/hello-world'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without the @ prefix', () => {
      const value = 'https://listed.to/alice/feed.rss'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an author path without the feed segment', () => {
      const value = 'https://listed.to/authors/12345'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/@alice/feed.rss'

      expect(listed.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(listed.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://listed.to/@alice/feed.rss'

      expect(listed.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should encode a space in a username', () => {
      const value = { username: 'alice example' }
      const expected = 'https://listed.to/@alice%20example/feed.rss'

      expect(listed.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should return undefined for the blog feed without a username', () => {
      const value = {}

      expect(listed.feeds.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the blog feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://listed.to/@alice/feed.rss',
        hint: { key: 'listed:blog' },
      }

      expect(listed.feeds.getFeedEntry('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the blog feed under feed.rss and under feed', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://listed.to/@alice/feed.rss', 'https://listed.to/@alice/feed'],
        hint: { key: 'listed:blog' },
      }

      expect(listed.feeds.getFeedSpellings('blog', { values: value })).toEqual(expected)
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

      expect(listed.feeds.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })

    it('should return the author feed from the author id alone', () => {
      const value = { id: '12345' }
      const expected: FeedEntry = {
        uri: 'https://listed.to/authors/12345/feed',
        hint: { key: 'listed:blog' },
      }

      expect(listed.feeds.getFeedSpellings('blog', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [listed])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = listed.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [listed])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://listed.to/@alice/feed.rss'

      expect(getMainFeedUrl(value, [listed])).toBe(value)
    })

    it('should keep an author feed, which names no username, on its own main URL', () => {
      const value = 'https://listed.to/authors/12345/feed'

      expect(getMainFeedUrl(value, [listed])).toBe(value)
    })

    it('should return undefined for a blog feed with a trailing slash', () => {
      const value = 'https://listed.to/@alice/feed/'

      expect(getMainFeedUrl(value, [listed])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/@alice/feed'

      expect(getMainFeedUrl(value, [listed])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [listed])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = listed.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(listed.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = listed.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
