import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { letterboxd } from './letterboxd.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://letterboxd.com/alice/rss/', { key: 'letterboxd:diary' }],
  ['http://letterboxd.com/alice/rss/', { key: 'letterboxd:diary' }],
  ['https://embed.letterboxd.com/alice/rss/', { key: 'letterboxd:diary' }],
  ['https://letterboxd.com/journal/rss/', { key: 'letterboxd:journal' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://embed.letterboxd.com/alice/rss/', 'https://letterboxd.com/alice/rss/'],
  ['http://embed.letterboxd.com/alice/rss/', 'https://letterboxd.com/alice/rss/'],
  ['http://letterboxd.com/alice/rss/', 'https://letterboxd.com/alice/rss/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.letterboxd.com/alice/rss/', 'https://letterboxd.com/alice/rss/'],
  ['http://www.letterboxd.com/journal/rss/', 'https://letterboxd.com/journal/rss/'],
]

const feedLeftAloneUrls = [
  'https://www.letterboxd.com/alice/rss',
  'http://www.letterboxd.com/journal/rss',
]

const pageCases: Array<PageCase> = [
  ['https://letterboxd.com/dave', 'member', { username: 'dave' }],
  ['https://letterboxd.com/dave/films/', 'member', { username: 'dave' }],
  ['https://letterboxd.com/dave/films/diary/', 'member', { username: 'dave' }],
  [
    'https://letterboxd.com/dave/list/official-top-250-narrative-feature-films/',
    'member',
    { username: 'dave' },
  ],
  ['https://letterboxd.com/Dave', 'member', { username: 'Dave' }],
  ['https://letterboxd.com/journal/', 'journal', {}],
  ['https://letterboxd.com/journal', 'journal', {}],
  ['https://letterboxd.com/journal/the-best-films-of-the-year', 'journal', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.letterboxd.com/dave', 'member', { username: 'dave' }],
]

const refusedPageValues: Array<string> = [
  'https://letterboxd.com',
  'https://letterboxd.com/robots.txt',
  'https://example.com/letterboxd',
  'https://example.org/letterboxd',
  'https://letterboxd.com/',
  'not-a-url',
]

describe('letterboxd', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = letterboxd.feeds.readUrl(value)

      expect(letterboxd.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a member page', () => {
      const value = 'https://letterboxd.com/alice/'

      expect(letterboxd.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a films page of a member', () => {
      const value = 'https://letterboxd.com/alice/films/'

      expect(letterboxd.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a member feed on another host', () => {
      const value = 'https://example.com/alice/rss/'

      expect(letterboxd.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file name in place of the member', () => {
      const value = 'https://letterboxd.com/robots.txt/rss/'

      expect(letterboxd.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the journal feed', () => {
      const expected = 'https://letterboxd.com/journal/rss/'

      expect(letterboxd.feeds.getFeedUrl('journal')).toBe(expected)
    })

    it('should build the diary feed of a member', () => {
      const value = { username: 'alice' }
      const expected = 'https://letterboxd.com/alice/rss/'

      expect(letterboxd.feeds.getFeedUrl('diary', { values: value })).toBe(expected)
    })

    it('should return undefined for the diary feed of a file name in place of the member', () => {
      const value = { username: 'robots.txt' }

      expect(letterboxd.feeds.getFeedUrl('diary', { values: value })).toBeUndefined()
    })

    it('should return undefined for the diary feed without a username', () => {
      const value = {}

      expect(letterboxd.feeds.getFeedUrl('diary', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the diary feed on letterboxd.com and on embed.letterboxd.com', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://letterboxd.com/alice/rss/', 'https://embed.letterboxd.com/alice/rss/'],
        hint: { key: 'letterboxd:diary' },
      }

      expect(letterboxd.feeds.getFeedSpellings('diary', { values: value })).toEqual(expected)
    })

    it('should return the journal feed in its one spelling', () => {
      const expected: FeedEntry = {
        uri: 'https://letterboxd.com/journal/rss/',
        hint: { key: 'letterboxd:journal' },
      }

      expect(letterboxd.feeds.getFeedSpellings('journal')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [letterboxd])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = letterboxd.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [letterboxd])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a diary feed already on its main URL', () => {
      const value = 'https://letterboxd.com/alice/rss/'

      expect(getMainFeedUrl(value, [letterboxd])).toBe(value)
    })

    it('should keep the journal feed already on its main URL', () => {
      const value = 'https://letterboxd.com/journal/rss/'

      expect(getMainFeedUrl(value, [letterboxd])).toBe(value)
    })

    it('should return undefined for a diary feed without the trailing slash', () => {
      const value = 'https://embed.letterboxd.com/alice/rss'

      expect(getMainFeedUrl(value, [letterboxd])).toBeUndefined()
    })

    it('should return undefined for a member feed on another host', () => {
      const value = 'http://example.com/alice/rss/'

      expect(getMainFeedUrl(value, [letterboxd])).toBeUndefined()
    })

    it('should return undefined for a file name in place of the member on the www host', () => {
      const value = 'https://www.letterboxd.com/robots.txt/rss/'

      expect(getMainFeedUrl(value, [letterboxd])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [letterboxd])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://letterboxd.com/Journal'
      const expected = 'journal'
      const page = letterboxd.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = letterboxd.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(letterboxd.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = letterboxd.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should read the default avatar of any size as a placeholder', () => {
      const value = 'https://s.ltrbxd.com/static/img/avatar48-DSi8lXxI.png'
      const expected = 'placeholder'
      const key = letterboxd.favicons.readUrl(value)?.key

      expect(key).toBe(expected)
    })

    it('should write a resized avatar as the largest crop', () => {
      const value =
        'https://a.ltrbxd.com/resized/avatar/upload/1/2/3/4/shard/avtr-0-48-0-48-crop.jpg?v=abc123'
      const expected =
        'https://a.ltrbxd.com/resized/avatar/upload/1/2/3/4/shard/avtr-0-1000-0-1000-crop.jpg?v=abc123'

      expect(letterboxd.favicons.getMainFaviconUrl(value)).toBe(expected)
    })
  })
})
