import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { rssCom } from './rssCom.js'

const feedClaimValues: Array<string> = [
  'https://media.rss.com/alice-show/feed.xml',
  'http://media.rss.com/alice-show/feed.xml',
]

const pageCases: Array<PageCase> = [
  ['https://rss.com/podcasts/podcasting101', 'podcast', { show: 'podcasting101' }],
  ['https://rss.com/es/podcasts/podcasting101', 'podcast', { locale: 'es', show: 'podcasting101' }],
  [
    'https://rss.com/fil/podcasts/podcasting101',
    'podcast',
    { locale: 'fil', show: 'podcasting101' },
  ],
  [
    'https://rss.com/podcasts/podcasting101/episodes/some-episode',
    'podcast',
    { show: 'podcasting101' },
  ],
  ['https://rss.com/it/podcasts/podcasting101', 'podcast', { locale: 'it', show: 'podcasting101' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.rss.com/podcasts/some-show', 'podcast', { show: 'some-show' }],
  ['https://rss.com/Podcasts/podcasting101', 'podcast', { show: 'podcasting101' }],
]

const refusedPageValues: Array<string> = [
  'https://rss.com/xx/podcasts/podcasting101',
  'https://rss.com/',
  'https://example.com/podcasts/podcasting101',
  'https://rss.com',
  'https://example.com',
  'https://rss.com/about',
  'not-a-url',
]

describe('rssCom', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the podcast hint of %s', (value) => {
      const exactRead = rssCom.feeds.readUrl(value)

      const expected: FeedHint = { key: 'rss-com:podcast' }

      expect(rssCom.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://rss.com/podcasts/alice-show'

      expect(rssCom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show path on the feed host without the feed file', () => {
      const value = 'https://media.rss.com/alice-show/'

      expect(rssCom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed file without a show', () => {
      const value = 'https://media.rss.com/feed.xml'

      expect(rssCom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file below a folder of a show', () => {
      const value = 'https://media.rss.com/alice-show/episodes/feed.xml'

      expect(rssCom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://rss.com/alice-show/feed.xml'

      expect(rssCom.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/alice-show/feed.xml'

      expect(rssCom.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { show: 'alice-show' }
      const expected = 'https://media.rss.com/alice-show/feed.xml'

      expect(rssCom.feeds.getFeedUrl('podcast', { values: value })).toBe(expected)
    })

    it('should return undefined for the podcast feed without a show', () => {
      const value = {}

      expect(rssCom.feeds.getFeedUrl('podcast', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { show: 'alice-show' }
      const expected: FeedEntry = {
        uri: 'https://media.rss.com/alice-show/feed.xml',
        hint: { key: 'rss-com:podcast' },
      }

      expect(rssCom.feeds.getFeedEntry('podcast', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://media.rss.com/alice-show/feed.xml'
      const expected = 'https://media.rss.com/alice-show/feed.xml'

      expect(getMainFeedUrl(value, [rssCom])).toBe(expected)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://media.rss.com/alice-show/feed.xml'

      expect(getMainFeedUrl(value, [rssCom])).toBe(value)
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'http://example.com/alice-show/feed.xml'

      expect(getMainFeedUrl(value, [rssCom])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = rssCom.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(rssCom.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://rss.com/Podcasts/podcasting101'
      const page = rssCom.pages.readUrl(value)

      expect(page?.key).toBe('podcast')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = rssCom.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
