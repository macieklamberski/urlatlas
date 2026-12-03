import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { learnku } from './learnku.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://learnku.com/feed', { key: 'learnku:site' }],
  ['http://learnku.com/feed', { key: 'learnku:site' }],
  ['https://learnku.com/example/feed', { key: 'learnku:community' }],
  ['http://learnku.com/example/feed', { key: 'learnku:community' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.learnku.com/feed', { key: 'learnku:site' }],
  ['https://www.learnku.com/example/feed', { key: 'learnku:community' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://learnku.com/feed', 'https://learnku.com/feed'],
  ['http://learnku.com/example/feed', 'https://learnku.com/example/feed'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.learnku.com/feed', 'https://learnku.com/feed'],
  ['https://www.learnku.com/example/feed', 'https://learnku.com/example/feed'],
]

const feedLeftAloneUrls = ['https://learnku.com/feed/', 'https://learnku.com/example/feed/']

const pageCases: Array<PageCase> = [
  ['https://learnku.com/laravel', 'community', { community: 'laravel' }],
  ['https://learnku.com/', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['http://www.learnku.com/laravel', 'community', { community: 'laravel' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com/laravel',
  'not-a-url',
]

describe('learnku', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = learnku.feeds.readUrl(value)

      expect(learnku.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a community page', () => {
      const value = 'https://learnku.com/example'

      expect(learnku.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the home page', () => {
      const value = 'https://learnku.com/'

      expect(learnku.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a community section', () => {
      const value = 'https://learnku.com/example/topics/feed'

      expect(learnku.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community path outside /feed', () => {
      const value = 'https://learnku.com/example/rss'

      expect(learnku.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the community feed path on another host', () => {
      const value = 'https://example.com/example/feed'

      expect(learnku.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site feed path on another host', () => {
      const value = 'https://example.com/feed'

      expect(learnku.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(learnku.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the site feed', () => {
      const expected = 'https://learnku.com/feed'

      expect(learnku.feeds.getFeedUrl('site')).toBe(expected)
    })

    it('should build the feed of a community', () => {
      const value = { community: 'example' }
      const expected = 'https://learnku.com/example/feed'

      expect(learnku.feeds.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should return undefined for the community feed without a community', () => {
      const value = {}

      expect(learnku.feeds.getFeedUrl('community', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the site feed with its hint', () => {
      const expected: FeedEntry = {
        uri: 'https://learnku.com/feed',
        hint: { key: 'learnku:site' },
      }

      expect(learnku.feeds.getFeedEntry('site')).toEqual(expected)
    })

    it('should return the feed of a community with its hint', () => {
      const value = { community: 'example' }
      const expected: FeedEntry = {
        uri: 'https://learnku.com/example/feed',
        hint: { key: 'learnku:community' },
      }

      expect(learnku.feeds.getFeedEntry('community', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [learnku])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = learnku.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [learnku])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep the site feed already on its main URL', () => {
      const value = 'https://learnku.com/feed'

      expect(getMainFeedUrl(value, [learnku])).toBe(value)
    })

    it('should keep a community feed already on its main URL', () => {
      const value = 'https://learnku.com/example/feed'

      expect(getMainFeedUrl(value, [learnku])).toBe(value)
    })

    it('should return undefined for a community feed with a trailing slash', () => {
      const value = 'http://learnku.com/example/feed/'

      expect(getMainFeedUrl(value, [learnku])).toBeUndefined()
    })

    it('should return undefined for a community page', () => {
      const value = 'https://www.learnku.com/example'

      expect(getMainFeedUrl(value, [learnku])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [learnku])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = learnku.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(learnku.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = learnku.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
