import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { netcrew } from './netcrew.js'

const feedValues: Array<string> = [
  'https://example.com/rss/10/list1.xml',
  'https://example.com/rss/20/list1.xml',
]

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.html', 'home', { scheme: 'https', host: 'example.com' }],
  ['http://example.com/', 'home', { scheme: 'http', host: 'example.com' }],
  [
    'https://example.com/ssi/js/search-trend.js?v=2',
    'script',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/ssi/css/common.css',
    'stylesheet',
    { scheme: 'https', host: 'example.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://example.com/INDEX.HTML', 'home', { scheme: 'https', host: 'example.com' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/soshiki/12/',
  'https://example.com/site/news/1234.html',
  'not-a-url',
  'https://example.com/ssi/js/search.js',
  'https://example.com/theme/ssi/css/common.css',
]

describe('netcrew', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(netcrew.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for the RSS 2.0 spelling of the updates feed', () => {
      const value = 'https://example.com/rss/20/list1.xml'

      expect(getMainFeedUrl(value, [netcrew])).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS 1.0 spelling of the updates feed under a root', () => {
      const value = netcrew.feeds.getFeedUrl('updates', {
        values: { scheme: 'https', host: 'example.com' },
      })
      const expected = 'https://example.com/rss/10/list1.xml'

      expect(value).toBe(expected)
    })

    it('should return undefined for an updates feed without a host', () => {
      const value = netcrew.feeds.getFeedUrl('updates')

      expect(value).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the RSS 1.0 and RSS 2.0 spellings under a root', () => {
      const value = netcrew.feeds.getFeedSpellings('updates', {
        values: {
          scheme: 'https',
          host: 'example.com',
        },
      })
      const expected: FeedSpellings = {
        uri: ['https://example.com/rss/10/list1.xml', 'https://example.com/rss/20/list1.xml'],
        hint: { key: 'netcrew:updates' },
      }

      expect(value).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should list both spellings at the origin of the home page', () => {
      const value = 'https://example.com/'
      const expected: FeedSpellings = {
        uri: ['https://example.com/rss/10/list1.xml', 'https://example.com/rss/20/list1.xml'],
        hint: { key: 'netcrew:updates' },
      }
      const feed = netcrew.feeds.forSite(value)?.getFeedSpellings('updates')

      expect(feed).toEqual(expected)
    })

    it('should keep the scheme and host of the index page', () => {
      const value = 'http://www.example.com/index.html'
      const expected: FeedSpellings = {
        uri: ['http://www.example.com/rss/10/list1.xml', 'http://www.example.com/rss/20/list1.xml'],
        hint: { key: 'netcrew:updates' },
      }
      const feed = netcrew.feeds.forSite(value)?.getFeedSpellings('updates')

      expect(feed).toEqual(expected)
    })

    it('should build the RSS 1.0 spelling at the origin of a section page', () => {
      const value = 'https://example.com/soshiki/12/'
      const expected = 'https://example.com/rss/10/list1.xml'
      const feedUrl = netcrew.feeds.forSite(value)?.getFeedUrl('updates')

      expect(feedUrl).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = netcrew.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(netcrew.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/Index.html'
      const options = { isAnyHost: true }
      const page = netcrew.pages.readUrl(value, options)

      expect(page?.key).toBe('home')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = netcrew.pages.readUrl(value, options)

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
