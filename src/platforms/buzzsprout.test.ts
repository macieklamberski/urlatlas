import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { buzzsprout } from './buzzsprout.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://rss.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['http://rss.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['https://feeds.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['https://buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
  ['https://www.buzzsprout.com/12345.rss', { key: 'buzzsprout:podcast' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://rss.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
  ['https://feeds.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
  ['https://buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
  ['https://www.buzzsprout.com/12345.rss', 'https://rss.buzzsprout.com/12345.rss'],
]

const pageCases: Array<PageCase> = [
  ['https://www.buzzsprout.com/1765577', 'podcast', { podcastId: '1765577' }],
  ['https://buzzsprout.com/1765577', 'podcast', { podcastId: '1765577' }],
  [
    'https://www.buzzsprout.com/1765577/episodes/some-episode',
    'podcast',
    { podcastId: '1765577', tail: ['episodes', 'some-episode'] },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.buzzsprout.com/features',
  'https://example.com/1765577',
  'https://buzzsprout.com',
  'https://example.com',
  'https://example.com/',
  'https://www.buzzsprout.com/',
  'https://www.buzzsprout.com/about',
  'not-a-url',
]

describe('buzzsprout', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(buzzsprout.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.buzzsprout.com/12345'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast id without .rss on the feed host', () => {
      const value = 'https://rss.buzzsprout.com/12345'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an .rss path below a podcast id', () => {
      const value = 'https://rss.buzzsprout.com/12345/episodes.rss'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a word in place of the podcast id', () => {
      const value = 'https://rss.buzzsprout.com/my-show.rss'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://rss.buzzsprout.com/'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/12345.rss'

      expect(buzzsprout.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { podcastId: '12345' }
      const expected = 'https://rss.buzzsprout.com/12345.rss'

      expect(buzzsprout.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should return undefined for the podcast feed of a word in place of the podcast id', () => {
      const value = { podcastId: 'my-show' }

      expect(buzzsprout.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })

    it('should return undefined for the podcast feed without a podcast id', () => {
      const value = {}

      expect(buzzsprout.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a podcast with its hint', () => {
      const value = { podcastId: '12345' }
      const expected: FeedEntry = {
        uri: 'https://rss.buzzsprout.com/12345.rss',
        hint: { key: 'buzzsprout:podcast' },
      }

      expect(buzzsprout.feeds.getFeedEntry('podcast', value)).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the podcast feed on the rss, the feeds and the apex host', () => {
      const value = { podcastId: '12345' }
      const expected: FeedEntry = {
        uri: [
          'https://rss.buzzsprout.com/12345.rss',
          'https://feeds.buzzsprout.com/12345.rss',
          'https://buzzsprout.com/12345.rss',
        ],
        hint: { key: 'buzzsprout:podcast' },
      }

      expect(buzzsprout.feeds.getFeedSpellings('podcast', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [buzzsprout])).toBe(expected)
    })

    it('should return undefined for a podcast feed already on its main URL', () => {
      const value = 'https://rss.buzzsprout.com/12345.rss'

      expect(getMainFeedUrl(value, [buzzsprout])).toBeUndefined()
    })

    it('should return undefined for a word in place of the podcast id', () => {
      const value = 'https://feeds.buzzsprout.com/my-show.rss'

      expect(getMainFeedUrl(value, [buzzsprout])).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://www.buzzsprout.com/12345'

      expect(getMainFeedUrl(value, [buzzsprout])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = buzzsprout.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(buzzsprout.pages.read(value)).toBeUndefined()
    })
  })
})
