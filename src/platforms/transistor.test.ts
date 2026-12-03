import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { transistor } from './transistor.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.transistor.fm/bob-podcast', { key: 'transistor:podcast' }],
  ['https://feeds.transistor.fm/alice.show', { key: 'transistor:podcast' }],
  ['http://feeds.transistor.fm/bob-podcast', { key: 'transistor:podcast' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://feeds.transistor.fm/bob-podcast/', { key: 'transistor:podcast' }],
]

const pageCases: Array<PageCase> = [
  [
    'https://alice.transistor.fm/',
    'show',
    { slug: 'alice', domain: 'transistor.fm', scheme: 'https' },
  ],
  [
    'https://alice.transistor.fm/episodes/one',
    'show',
    { slug: 'alice', domain: 'transistor.fm', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://transistor.fm/',
  'https://www.transistor.fm/',
  'https://a.b.transistor.fm/',
  'https://example.com/',
  'not-a-url',
]

describe('transistor', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = transistor.feeds.readUrl(value)

      expect(transistor.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a show page', () => {
      const value = 'https://bob-podcast.transistor.fm/'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.transistor.fm/'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a nested path on the feed host', () => {
      const value = 'https://feeds.transistor.fm/bob-podcast/episodes'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://transistor.fm/bob-podcast'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/bob-podcast'

      expect(transistor.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(transistor.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the podcast feed of a slug', () => {
      const value = { slug: 'bob-podcast' }
      const expected = 'https://feeds.transistor.fm/bob-podcast'

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should keep a dot in a slug', () => {
      const value = { slug: 'alice.show' }
      const expected = 'https://feeds.transistor.fm/alice.show'

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should encode a space in a slug', () => {
      const value = { slug: 'bob podcast' }
      const expected = 'https://feeds.transistor.fm/bob%20podcast'

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a slug', () => {
      const value = {}

      expect(transistor.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the podcast feed of a slug with its hint', () => {
      const value = { slug: 'bob-podcast' }
      const expected: FeedEntry = {
        uri: 'https://feeds.transistor.fm/bob-podcast',
        hint: { key: 'transistor:podcast' },
      }

      expect(transistor.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a podcast feed over http under https', () => {
      const value = 'http://feeds.transistor.fm/bob-podcast'
      const expected = 'https://feeds.transistor.fm/bob-podcast'

      expect(getMainFeedUrl(value, [transistor])).toBe(expected)
    })

    it('should keep a podcast feed already on its main URL', () => {
      const value = 'https://feeds.transistor.fm/bob-podcast'

      expect(getMainFeedUrl(value, [transistor])).toBe(value)
    })

    it('should return undefined for a show page', () => {
      const value = 'http://bob-podcast.transistor.fm/'

      expect(getMainFeedUrl(value, [transistor])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = transistor.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(transistor.pages.readUrl(value)).toBeUndefined()
    })
  })
})
