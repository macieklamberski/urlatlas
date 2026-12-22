import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import {
  expectFeedHint,
  expectMainFeedUrl,
  expectMainUrl,
  expectRead,
  expectSchemeRead,
} from './cases.js'
import { plurk } from './plurk.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://www.plurk.com/user/alice.xml', { key: 'plurk:plurks' }],
  ['http://www.plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://www.plurk.com/p/abc123.xml', { key: 'plurk:responses' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://plurk.com/alice.xml', { key: 'plurk:plurks' }],
  ['https://plurk.com/p/abc123.xml', { key: 'plurk:responses' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.plurk.com/user/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['http://www.plurk.com/alice.xml', 'http://www.plurk.com/alice.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://plurk.com/user/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['https://plurk.com/alice.xml', 'https://www.plurk.com/alice.xml'],
  ['https://plurk.com/p/abc123.xml', 'https://www.plurk.com/p/abc123.xml'],
  ['http://plurk.com/p/abc123.xml', 'http://www.plurk.com/p/abc123.xml'],
]

const pageCases: Array<PageCase> = [['https://plurk.com/alice/', 'user', { username: 'alice' }]]

const edgePageCases: Array<PageCase> = [
  ['https://www.plurk.com/p/abc123', 'post', { postId: 'abc123' }],
  ['https://www.plurk.com/m/p/abc123', 'post', { postId: 'abc123' }],
  ['https://www.plurk.com/P/abc123/', 'post', { postId: 'abc123' }],
  ['https://www.plurk.com/alice', 'user', { username: 'alice' }],
  ['https://www.plurk.com/caf%C3%A9', 'user', { username: 'café' }],
  ['https://www.plurk.com/u/alice', 'user', { username: 'alice' }],
  ['https://www.plurk.com/m/u/alice', 'user', { username: 'alice' }],
  ['https://www.plurk.com/m/alice/friends', 'user', { username: 'alice' }],
  ['https://www.plurk.com/p', 'app', {}],
  ['https://www.plurk.com/m/', 'app', {}],
  ['https://www.plurk.com/p/', 'app', {}],
  ['https://www.plurk.com/u/', 'app', {}],
  ['https://www.plurk.com/u', 'app', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.plurk.com/',
  'https://www.plurk.com/robots.txt',
  'https://example.com/alice',
]

const feedPageCases: Array<PageCase> = [
  ['https://plurk.com/p/3j6p8yayds.xml', 'post', { postId: '3j6p8yayds', scheme: 'https' }],
  ['https://plurk.com/alice.xml', 'user', { username: 'alice', scheme: 'https' }],
  ['https://plurk.com/user/alice.xml', 'user', { username: 'alice', scheme: 'https' }],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://plurk.com/p/3j6p8yayds.xml', 'https://plurk.com/p/3j6p8yayds'],
  ['https://plurk.com/alice.xml', 'https://plurk.com/alice'],
  ['https://plurk.com/user/alice.xml', 'https://plurk.com/u/alice'],
]

describe('plurk', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(plurk, [value, expected], false)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://www.plurk.com/alice'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a post page', () => {
      const value = 'https://www.plurk.com/p/abc123'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a folder that names no feed', () => {
      const value = 'https://www.plurk.com/t/topic.xml'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user under /user/', () => {
      const value = 'https://www.plurk.com/user/alice/extra.xml'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice.xml'

      expect(plurk.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the plurks hint for a plurks feed of a user named as the post route', () => {
      const value = 'https://www.plurk.com/p.xml'
      const expected: FeedHint = { key: 'plurk:plurks' }

      expect(plurk.feeds.getFeedHint(value)).toEqual(expected)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(plurk, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the plurks feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://www.plurk.com/alice.xml'

      expect(plurk.feeds.getFeedUrl('plurks', { values: value })).toBe(expected)
    })

    it('should build the responses feed of a post', () => {
      const value = { postId: 'abc123' }
      const expected = 'https://www.plurk.com/p/abc123.xml'

      expect(plurk.feeds.getFeedUrl('responses', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the plurks feed at the root and under /user/', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://www.plurk.com/alice.xml', 'https://www.plurk.com/user/alice.xml'],
        hint: { key: 'plurk:plurks' },
      }

      expect(plurk.feeds.getFeedSpellings('plurks', { values: value })).toEqual(expected)
    })

    it('should return the responses feed in its one spelling', () => {
      const value = { postId: 'abc123' }
      const expected: FeedEntry = {
        uri: 'https://www.plurk.com/p/abc123.xml',
        hint: { key: 'plurk:responses' },
      }

      expect(plurk.feeds.getFeedSpellings('responses', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(plurk, [value, expected], false)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/user/alice.xml'

      expect(getMainFeedUrl(value, [plurk])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(plurk, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(plurk.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(plurk.pages, [value, expected], false)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(plurk.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(plurk.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.plurk.com/P/abc123'
      const page = plurk.pages.readUrl(value)

      expect(page?.key).toBe('post')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectSchemeRead(plurk.pages, [value, key, params], true)
      })
    })
  })
})
