import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { hackernews } from './hackernews.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://news.ycombinator.com/rss', { key: 'hackernews:front' }],
  ['http://news.ycombinator.com/rss', { key: 'hackernews:front' }],
  ['https://news.ycombinator.com/showrss', { key: 'hackernews:show' }],
  ['http://news.ycombinator.com/showrss', { key: 'hackernews:show' }],
  ['https://news.ycombinator.com/bigrss', { key: 'hackernews:front-full' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://news.ycombinator.com/rss', 'https://news.ycombinator.com/rss'],
  ['http://news.ycombinator.com/showrss', 'https://news.ycombinator.com/showrss'],
  ['http://news.ycombinator.com/bigrss', 'https://news.ycombinator.com/bigrss'],
]

const feedMainUrls = [
  'https://news.ycombinator.com/rss',
  'https://news.ycombinator.com/showrss',
  'https://news.ycombinator.com/bigrss',
]

const feedLeftAloneUrls = [
  'http://news.ycombinator.com/bigrss/',
  'http://news.ycombinator.com/show',
]

const pageCases: Array<PageCase> = [
  ['https://news.ycombinator.com/show', 'show', {}],
  ['https://news.ycombinator.com/item?id=1', 'home', {}],
  ['https://news.ycombinator.com', 'home', {}],
  ['https://news.ycombinator.com/news', 'home', {}],
  ['https://news.ycombinator.com/item?id=12345', 'home', {}],
  ['https://news.ycombinator.com/shownew', 'show', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://news.ycombinator.com/show/', 'show', {}],
  ['https://news.ycombinator.com/shownew/', 'show', {}],
  ['https://news.ycombinator.com/Show', 'show', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://ycombinator.com',
  'https://example.com',
  'not-a-url',
]

describe('hackernews', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = hackernews.feeds.readUrl(value)

      expect(hackernews.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the Show HN page', () => {
      const value = 'https://news.ycombinator.com/show'

      expect(hackernews.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the front page', () => {
      const value = 'https://news.ycombinator.com/'

      expect(hackernews.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a feed', () => {
      const value = 'https://news.ycombinator.com/rss/extra'

      expect(hackernews.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path no row lists', () => {
      const value = 'https://news.ycombinator.com/askrss'

      expect(hackernews.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the apex', () => {
      const value = 'https://ycombinator.com/rss'

      expect(hackernews.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/rss'

      expect(hackernews.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the front page feed', () => {
      const expected = 'https://news.ycombinator.com/rss'

      expect(hackernews.feeds.getFeedUrl('front')).toBe(expected)
    })

    it('should build the Show HN feed', () => {
      const expected = 'https://news.ycombinator.com/showrss'

      expect(hackernews.feeds.getFeedUrl('show')).toBe(expected)
    })

    it('should build the full front page feed', () => {
      const expected = 'https://news.ycombinator.com/bigrss'

      expect(hackernews.feeds.getFeedUrl('front-full')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the full front page feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://news.ycombinator.com/bigrss',
        hint: { key: 'hackernews:front-full' },
      }

      expect(hackernews.feeds.getFeedEntry('front-full')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = hackernews.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hackernews])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = hackernews.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [hackernews])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [hackernews])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = hackernews.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(hackernews.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://news.ycombinator.com/Show'
      const page = hackernews.pages.readUrl(value)

      expect(page?.key).toBe('show')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = hackernews.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
