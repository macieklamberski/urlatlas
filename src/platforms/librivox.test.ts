import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { librivox } from './librivox.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://librivox.org/rss/12345', { key: 'librivox:audiobook' }],
  ['http://librivox.org/rss/12345', { key: 'librivox:audiobook' }],
  ['https://librivox.org/rss/latest_releases', { key: 'librivox:latest' }],
  ['http://librivox.org/rss/latest_releases', { key: 'librivox:latest' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://librivox.org/rss/12345/', { key: 'librivox:audiobook' }],
  ['https://librivox.org/rss/latest_releases/', { key: 'librivox:latest' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://librivox.org/rss/12345', 'https://librivox.org/rss/12345'],
  ['http://librivox.org/rss/latest_releases', 'https://librivox.org/rss/latest_releases'],
]

const pageCases: Array<PageCase> = [
  [
    'https://librivox.org/pride-and-prejudice-by-jane-austen',
    'audiobook',
    { slug: 'pride-and-prejudice-by-jane-austen' },
  ],
  ['https://librivox.org/author/85', 'site', {}],
  ['https://librivox.org/pages/librivox-feeds/', 'site', {}],
  ['https://librivox.org/', 'site', {}],
  ['https://librivox.org/rss/12345', 'site', {}],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://librivox.org/pride-and-prejudice-by-jane-austen/',
    'audiobook',
    { slug: 'pride-and-prejudice-by-jane-austen' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/pride-and-prejudice-by-jane-austen/',
  'not-a-url',
]

describe('librivox', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = librivox.feeds.readUrl(value)

      expect(librivox.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an audiobook page', () => {
      const value = 'https://librivox.org/example-by-alice/'

      expect(librivox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path without an audiobook id', () => {
      const value = 'https://librivox.org/rss'

      expect(librivox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the audiobook id', () => {
      const value = 'https://librivox.org/rss/robots.txt'

      expect(librivox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below an audiobook feed', () => {
      const value = 'https://librivox.org/rss/12345/extra'

      expect(librivox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an audiobook feed path on another host', () => {
      const value = 'https://example.com/rss/12345'

      expect(librivox.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a URL that does not parse', () => {
      const value = 'not a url'

      expect(librivox.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(librivox.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the new releases feed', () => {
      const expected = 'https://librivox.org/rss/latest_releases'

      expect(librivox.feeds.getFeedUrl('latest')).toBe(expected)
    })

    it('should build the feed of an audiobook', () => {
      const value = { audiobookId: '12345' }
      const expected = 'https://librivox.org/rss/12345'

      expect(librivox.feeds.getFeedUrl('audiobook', { values: value })).toBe(expected)
    })

    it('should return undefined for the audiobook feed of a file in place of the id', () => {
      const value = { audiobookId: 'robots.txt' }

      expect(librivox.feeds.getFeedUrl('audiobook', { values: value })).toBeUndefined()
    })

    it('should return undefined for the audiobook feed without an audiobook id', () => {
      const value = {}

      expect(librivox.feeds.getFeedUrl('audiobook', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = librivox.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [librivox])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep an audiobook feed already on its main URL', () => {
      const value = 'https://librivox.org/rss/12345'

      expect(getMainFeedUrl(value, [librivox])).toBe(value)
    })

    it('should keep the new releases feed already on its main URL', () => {
      const value = 'https://librivox.org/rss/latest_releases'

      expect(getMainFeedUrl(value, [librivox])).toBe(value)
    })

    it('should return undefined for a file in place of the audiobook id', () => {
      const value = 'http://librivox.org/rss/robots.txt'

      expect(getMainFeedUrl(value, [librivox])).toBeUndefined()
    })

    it('should write an audiobook feed with a trailing slash as its main URL', () => {
      const value = 'https://librivox.org/rss/12345/'
      const expected = 'https://librivox.org/rss/12345'

      expect(getMainFeedUrl(value, [librivox])).toBe(expected)
    })

    it('should return undefined for an audiobook feed path on another host', () => {
      const value = 'http://example.com/rss/12345'

      expect(getMainFeedUrl(value, [librivox])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = librivox.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(librivox.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = librivox.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
