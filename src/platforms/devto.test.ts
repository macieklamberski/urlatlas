import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FaviconEntry, FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { devto } from './devto.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://dev.to/feed', { key: 'devto:community' }],
  ['http://dev.to/feed', { key: 'devto:community' }],
  ['https://dev.to/rss', { key: 'devto:community' }],
  ['https://dev.to/feed/latest', { key: 'devto:latest' }],
  ['https://dev.to/feed/tag/log4j2', { key: 'devto:tag' }],
  ['https://dev.to/feed/carol', { key: 'devto:posts' }],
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
  ['http://dev.to/feed', 'https://dev.to/feed'],
  ['http://dev.to/feed/carol', 'https://dev.to/feed/carol'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.dev.to/feed', 'https://dev.to/feed'],
  ['https://www.dev.to/feed/carol', 'https://dev.to/feed/carol'],
]

const pageCases: Array<PageCase> = [
  ['https://dev.to/some_user', 'profile', { owner: 'some_user' }],
  ['https://dev.to/alice/', 'profile', { owner: 'alice' }],
  ['https://dev.to/Alice', 'profile', { owner: 'Alice' }],
  ['https://dev.to/t/javascript', 'tag', { tag: 'javascript' }],
  ['https://dev.to/alice/some-article-1n45', 'profile', { owner: 'alice' }],
  ['https://dev.to/gde/production-rag-5g3', 'profile', { owner: 'gde' }],
  ['https://dev.to/bob-codes', 'profile', { owner: 'bob-codes' }],
  ['https://dev.to/', 'home', {}],
  ['https://dev.to/thepracticaldev', 'profile', { owner: 'thepracticaldev' }],
  ['https://dev.to/latest', 'latest', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.dev.to/alice', 'profile', { owner: 'alice' }],
  ['https://dev.to/T/javascript', 'tag', { tag: 'javascript' }],
  ['https://dev.to/Latest/', 'latest', {}],
  ['https://dev.to/Latest', 'latest', {}],
  ['https://dev.to/latest/', 'latest', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/alice',
  'https://example.com/thepracticaldev',
  'not-a-url',
]

describe('devto', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = devto.feeds.readUrl(value)

      expect(devto.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://dev.to/carol'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article page', () => {
      const value = 'https://dev.to/carol/some-article-1n45'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://dev.to/t/log4j2'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the homepage', () => {
      const value = 'https://dev.to/'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user feed', () => {
      const value = 'https://dev.to/feed/carol/extra'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user path under /rss', () => {
      const value = 'https://dev.to/rss/carol'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed/carol'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file name in place of the owner', () => {
      const value = 'https://dev.to/feed/robots.txt'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed with its route in another letter case', () => {
      const value = 'https://dev.to/Feed/Tag/hash'

      expect(devto.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(devto.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the community feed', () => {
      const expected = 'https://dev.to/feed'

      expect(devto.feeds.getFeedUrl('community')).toBe(expected)
    })

    it('should build the latest feed', () => {
      const expected = 'https://dev.to/feed/latest'

      expect(devto.feeds.getFeedUrl('latest')).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'log4j2' }
      const expected = 'https://dev.to/feed/tag/log4j2'

      expect(devto.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should encode a hash in a tag', () => {
      const value = { tag: 'c#' }
      const expected = 'https://dev.to/feed/tag/c%23'

      expect(devto.feeds.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = {}

      expect(devto.feeds.getFeedUrl('tag', { values: value })).toBeUndefined()
    })

    it('should build the posts feed of an owner', () => {
      const value = { owner: 'carol' }
      const expected = 'https://dev.to/feed/carol'

      expect(devto.feeds.getFeedUrl('posts', { values: value })).toBe(expected)
    })

    it('should return undefined for the posts feed of a file name in place of the owner', () => {
      const value = { owner: 'robots.txt' }

      expect(devto.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })

    it('should return undefined for the posts feed without an owner', () => {
      const value = {}

      expect(devto.feeds.getFeedUrl('posts', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a tag with its hint', () => {
      const value = { tag: 'log4j2' }
      const expected: FeedEntry = {
        uri: 'https://dev.to/feed/tag/log4j2',
        hint: { key: 'devto:tag' },
      }

      expect(devto.feeds.getFeedEntry('tag', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the community feed at /feed and at /rss', () => {
      const expected: FeedSpellings = {
        uri: ['https://dev.to/feed', 'https://dev.to/rss'],
        hint: { key: 'devto:community' },
      }

      expect(devto.feeds.getFeedSpellings('community')).toEqual(expected)
    })

    it('should return the posts feed of an owner in its one spelling', () => {
      const value = { owner: 'carol' }
      const expected: FeedEntry = {
        uri: 'https://dev.to/feed/carol',
        hint: { key: 'devto:posts' },
      }

      expect(devto.feeds.getFeedSpellings('posts', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = devto.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [devto])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep the community feed already on its main URL', () => {
      const value = 'https://dev.to/feed'

      expect(getMainFeedUrl(value, [devto])).toBe(value)
    })

    it('should keep a posts feed already on its main URL', () => {
      const value = 'https://dev.to/feed/carol'

      expect(getMainFeedUrl(value, [devto])).toBe(value)
    })

    it('should return undefined for a tag feed with a capitalized route', () => {
      const value = 'https://dev.to/Feed/Tag/hash'

      expect(getMainFeedUrl(value, [devto])).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://dev.to/carol'

      expect(getMainFeedUrl(value, [devto])).toBeUndefined()
    })

    it('should return undefined for a file name in place of the owner on the www host', () => {
      const value = 'https://www.dev.to/feed/robots.txt'

      expect(getMainFeedUrl(value, [devto])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [devto])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = devto.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(devto.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://dev.to/T/javascript'
      const page = devto.pages.readUrl(value)

      expect(page?.key).toBe('tag')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = devto.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should build the users API URL of a user', () => {
      const value = {
        values: { owner: 'ben' },
        variant: 'user',
      }
      const expected: FaviconEntry = {
        uri: 'https://dev.to/api/users/by_username?url=ben',
        key: 'api',
        pointers: ['/profile_image'],
      }

      expect(devto.favicons.getFaviconEntry('api', value)).toEqual(expected)
    })

    it('should build the organizations API URL of an organization', () => {
      const value = {
        values: { owner: 'devteam' },
        variant: 'organization',
      }
      const expected: FaviconEntry = {
        uri: 'https://dev.to/api/organizations/devteam',
        key: 'api',
        pointers: ['/profile_image'],
      }

      expect(devto.favicons.getFaviconEntry('api', value)).toEqual(expected)
    })
  })
})
