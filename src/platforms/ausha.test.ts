import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import { ausha } from './ausha.js'
import type { FeedClaimCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feed.ausha.co/abc123', { key: 'ausha:podcast' }],
  ['http://feed.ausha.co/abc123', { key: 'ausha:podcast' }],
]

const feedLeftAloneUrls = ['https://feed.ausha.co/abc123/']

const pageCases: Array<PageCase> = [
  [
    'https://podcast.ausha.co/my-show',
    'show',
    { host: 'podcast.ausha.co', show: 'my-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/my-show',
    'show',
    { host: 'smartlink.ausha.co', show: 'my-show', scheme: 'https' },
  ],
  [
    'https://podcast.ausha.co/example-show',
    'show',
    { host: 'podcast.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://podcast.ausha.co/example-show/example-episode',
    'show',
    { host: 'podcast.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/example-show',
    'show',
    { host: 'smartlink.ausha.co', show: 'example-show', scheme: 'https' },
  ],
  [
    'https://smartlink.ausha.co/example-show/example-episode',
    'show',
    {
      host: 'smartlink.ausha.co',
      show: 'example-show',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://podcast.ausha.co/',
  'https://example.com/my-show',
  'https://www.ausha.co/example-show',
  'https://example.com/example-show',
  'https://example.com/',
  'not-a-url',
]

describe('ausha', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = ausha.feeds.readUrl(value)

      expect(ausha.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feed.ausha.co/'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a podcast feed', () => {
      const value = 'https://feed.ausha.co/abc123/episodes'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://podcast.ausha.co/example-show'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed id under another host', () => {
      const value = 'https://feed.example.com/abc123'

      expect(ausha.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { feedId: 'abc123' }
      const expected = 'https://feed.ausha.co/abc123'

      expect(ausha.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a feed id', () => {
      const value = {}

      expect(ausha.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [ausha])).toBeUndefined()
    })

    it('should write a podcast feed over http as its main URL', () => {
      const value = 'http://feed.ausha.co/abc123'
      const expected = 'https://feed.ausha.co/abc123'

      expect(getMainFeedUrl(value, [ausha])).toBe(expected)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://feed.ausha.co/abc123'

      expect(getMainFeedUrl(value, [ausha])).toBe(value)
    })

    it('should return undefined for a podcast feed with a trailing slash', () => {
      const value = 'https://feed.ausha.co/abc123/'

      expect(getMainFeedUrl(value, [ausha])).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://podcast.ausha.co/example-show'

      expect(getMainFeedUrl(value, [ausha])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = ausha.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(ausha.pages.readUrl(value)).toBeUndefined()
    })
  })
})
