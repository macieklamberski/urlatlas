import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { buttondown } from './buttondown.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['http://buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['https://buttondown.email/alice/rss', { key: 'buttondown:newsletter' }],
  ['http://buttondown.email/alice/rss', { key: 'buttondown:newsletter' }],
  ['https://buttondown.com/alice.example/rss', { key: 'buttondown:newsletter' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['http://www.buttondown.com/alice/rss', { key: 'buttondown:newsletter' }],
  ['https://www.buttondown.email/alice/rss', { key: 'buttondown:newsletter' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://buttondown.com/alice/rss', 'https://buttondown.com/alice/rss'],
  ['https://buttondown.email/alice/rss', 'https://buttondown.com/alice/rss'],
  ['http://buttondown.email/alice/rss', 'https://buttondown.com/alice/rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.buttondown.com/alice/rss', 'https://buttondown.com/alice/rss'],
  ['http://www.buttondown.com/alice/rss', 'https://buttondown.com/alice/rss'],
  ['https://www.buttondown.email/alice/rss', 'https://buttondown.com/alice/rss'],
]

const pageCases: Array<PageCase> = [
  ['https://buttondown.com/alice', 'newsletter', { username: 'alice' }],
  ['https://buttondown.email/alice', 'newsletter', { username: 'alice' }],
  ['https://buttondown.com/alice/archive', 'newsletter', { username: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.buttondown.com/user', 'newsletter', { username: 'user' }],
  ['https://www.buttondown.email/alice', 'newsletter', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://buttondown.com/',
  'https://example.com/alice',
  'https://buttondown.com',
  'https://example.com',
  'https://example.com/',
  'not-a-url',
]

describe('buttondown', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = buttondown.feeds.readUrl(value)

      expect(buttondown.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a newsletter page', () => {
      const value = 'https://buttondown.com/alice'

      expect(buttondown.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below the archive', () => {
      const value = 'https://buttondown.com/alice/archive/rss'

      expect(buttondown.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path without a username', () => {
      const value = 'https://buttondown.com/rss'

      expect(buttondown.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice/rss'

      expect(buttondown.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(buttondown.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a newsletter', () => {
      const value = { username: 'alice' }
      const expected = 'https://buttondown.com/alice/rss'

      expect(buttondown.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should build the feed of a newsletter with a dotted username', () => {
      const value = { username: 'alice.example' }
      const expected = 'https://buttondown.com/alice.example/rss'

      expect(buttondown.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should encode a slash in the username', () => {
      const value = { username: 'alice/bob' }
      const expected = 'https://buttondown.com/alice%2Fbob/rss'

      expect(buttondown.feeds.getFeedUrl('newsletter', { values: value })).toBe(expected)
    })

    it('should return undefined for the newsletter feed without a username', () => {
      const value = {}

      expect(buttondown.feeds.getFeedUrl('newsletter', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the newsletter feed on buttondown.com and on buttondown.email', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://buttondown.com/alice/rss', 'https://buttondown.email/alice/rss'],
        hint: { key: 'buttondown:newsletter' },
      }

      expect(buttondown.feeds.getFeedSpellings('newsletter', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = buttondown.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [buttondown])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a newsletter feed already on its main URL', () => {
      const value = 'https://buttondown.com/alice/rss'

      expect(getMainFeedUrl(value, [buttondown])).toBe(value)
    })

    it('should return undefined for a newsletter page on the legacy host', () => {
      const value = 'https://buttondown.email/alice'

      expect(getMainFeedUrl(value, [buttondown])).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice/rss'

      expect(getMainFeedUrl(value, [buttondown])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [buttondown])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = buttondown.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(buttondown.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = buttondown.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
