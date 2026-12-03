import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { royalroad } from './royalroad.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.royalroad.com/syndication/12345', { key: 'royalroad:fiction' }],
  ['http://www.royalroad.com/syndication/12345', { key: 'royalroad:fiction' }],
  ['https://www.royalroad.com/syndication/12345?count=1', { key: 'royalroad:fiction' }],
  ['https://www.royalroad.com/fiction/syndication/12345', { key: 'royalroad:fiction' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://royalroad.com/syndication/12345', { key: 'royalroad:fiction' }],
  ['https://royalroad.com/fiction/syndication/12345', { key: 'royalroad:fiction' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.royalroad.com/fiction/syndication/12345',
    'https://www.royalroad.com/syndication/12345',
  ],
  ['http://www.royalroad.com/syndication/12345', 'https://www.royalroad.com/syndication/12345'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://royalroad.com/fiction/syndication/12345',
    'https://www.royalroad.com/syndication/12345',
  ],
  ['https://royalroad.com/syndication/12345', 'https://www.royalroad.com/syndication/12345'],
  [
    'http://royalroad.com/syndication/12345?count=1',
    'https://www.royalroad.com/syndication/12345?count=1',
  ],
]

const feedLeftAloneUrls = ['http://royalroad.com/syndication/12345/']

const pageCases: Array<PageCase> = [
  [
    'https://www.royalroad.com/fiction/21220/mother-of-learning/chapter/301778/1-good-morning-brother',
    'fiction',
    {
      fictionId: '21220',
    },
  ],
  ['https://www.royalroad.com/fiction/21220/mother-of-learning', 'fiction', { fictionId: '21220' }],
  ['https://www.royalroad.com/fiction/21220', 'fiction', { fictionId: '21220' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://royalroad.com/fiction/21220', 'fiction', { fictionId: '21220' }],
  ['https://www.royalroad.com/Fiction/21220', 'fiction', { fictionId: '21220' }],
]

const refusedPageValues: Array<string> = [
  'https://www.royalroad.com/profile/123456',
  'https://example.com/fiction/21220',
  'https://www.royalroad.com/fictions/latest-updates',
  'not-a-url',
]

describe('royalroad', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = royalroad.feeds.readUrl(value)

      expect(royalroad.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a fiction page', () => {
      const value = 'https://www.royalroad.com/fiction/12345'

      expect(royalroad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a fiction page with its title', () => {
      const value = 'https://www.royalroad.com/fiction/12345/example-story'

      expect(royalroad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the syndication path without a fiction id', () => {
      const value = 'https://www.royalroad.com/syndication/'

      expect(royalroad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a fiction feed', () => {
      const value = 'https://www.royalroad.com/syndication/12345/chapters'

      expect(royalroad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/syndication/12345'

      expect(royalroad.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a fiction id that is not digits', () => {
      const value = 'https://www.royalroad.com/syndication/example-story'

      expect(royalroad.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(royalroad.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a fiction', () => {
      const value = { fictionId: '12345' }
      const expected = 'https://www.royalroad.com/syndication/12345'

      expect(royalroad.feeds.getFeedUrl('fiction', { values: value })).toBe(expected)
    })

    it('should return undefined for the fiction feed without a fiction id', () => {
      const value = {}

      expect(royalroad.feeds.getFeedUrl('fiction', { values: value })).toBeUndefined()
    })

    it('should return undefined for a fiction id that is not digits', () => {
      const value = { fictionId: 'example-story' }

      expect(royalroad.feeds.getFeedUrl('fiction', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a fiction with its hint', () => {
      const value = { fictionId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://www.royalroad.com/syndication/12345',
        hint: { key: 'royalroad:fiction' },
      }

      expect(royalroad.feeds.getFeedEntry('fiction', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the fiction feed under /syndication and under /fiction/syndication', () => {
      const value = { fictionId: '12345' }
      const expected: FeedSpellings = {
        uri: [
          'https://www.royalroad.com/syndication/12345',
          'https://www.royalroad.com/fiction/syndication/12345',
        ],
        hint: { key: 'royalroad:fiction' },
      }

      expect(royalroad.feeds.getFeedSpellings('fiction', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [royalroad])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = royalroad.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [royalroad])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a fiction feed already on its main URL', () => {
      const value = 'https://www.royalroad.com/syndication/12345'

      expect(getMainFeedUrl(value, [royalroad])).toBe(value)
    })

    it('should keep a fiction feed with a count already on its main URL', () => {
      const value = 'https://www.royalroad.com/syndication/12345?count=1'

      expect(getMainFeedUrl(value, [royalroad])).toBe(value)
    })

    it('should return undefined for a fiction feed with a trailing slash', () => {
      const value = 'http://royalroad.com/syndication/12345/'

      expect(getMainFeedUrl(value, [royalroad])).toBeUndefined()
    })

    it('should return undefined for a fiction page', () => {
      const value = 'https://royalroad.com/fiction/12345'

      expect(getMainFeedUrl(value, [royalroad])).toBeUndefined()
    })

    it('should return undefined for a fiction id that is not digits', () => {
      const value = 'https://royalroad.com/fiction/syndication/example-story'

      expect(getMainFeedUrl(value, [royalroad])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [royalroad])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = royalroad.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(royalroad.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.royalroad.com/Fiction/21220'
      const page = royalroad.pages.readUrl(value)

      expect(page?.key).toBe('fiction')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = royalroad.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
