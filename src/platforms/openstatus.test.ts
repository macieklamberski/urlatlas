import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { openstatus } from './openstatus.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.openstatus.dev/feed/rss', { key: 'openstatus:updates', format: 'rss' }],
  ['https://example.openstatus.dev/feed/atom', { key: 'openstatus:updates', format: 'atom' }],
  ['http://example.openstatus.dev/feed/atom', { key: 'openstatus:updates', format: 'atom' }],
  ['https://example.stpg.dev/feed/rss', { key: 'openstatus:updates', format: 'rss' }],
  ['https://example.stpg.dev/feed/atom', { key: 'openstatus:updates', format: 'atom' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://example.openstatus.dev/feed/rss/', { key: 'openstatus:updates', format: 'rss' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://example.openstatus.dev/feed/rss/', 'http://example.openstatus.dev/feed/rss'],
]

const pageCases: Array<PageCase> = [
  [
    'https://status.example.com/api/status/summary.json',
    'summary',
    { scheme: 'https', host: 'status.example.com' },
  ],
  [
    'http://status.example.com/api/status/summary.json',
    'summary',
    { scheme: 'http', host: 'status.example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://status.example.com/feed/rss',
  'https://status.example.com/status/api/status/summary.json',
]

describe('openstatus', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = openstatus.feeds.readUrl(value)

      expect(openstatus.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a page on a status page subdomain', () => {
      const value = 'https://example.openstatus.dev/events'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed in a format no row lists', () => {
      const value = 'https://example.openstatus.dev/feed/json'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://status.example.com/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.openstatus.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www host of the short domain', () => {
      const value = 'https://www.stpg.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://openstatus.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://status.example.openstatus.dev/feed/rss'

      expect(openstatus.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(openstatus.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a status page on a custom domain', () => {
      const value = 'https://status.example.com/'
      const expected = 'https://status.example.com/feed/rss'
      const pageFeeds = openstatus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('updates', { format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a status page on a custom domain', () => {
      const value = 'https://status.example.com/'
      const expected = 'https://status.example.com/feed/atom'
      const pageFeeds = openstatus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('updates', { format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a status page on the short domain', () => {
      const value = 'https://example.stpg.dev/events'
      const expected = 'https://example.stpg.dev/feed/rss'
      const pageFeeds = openstatus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('updates', { format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http status page', () => {
      const value = 'http://example.openstatus.dev/'
      const expected = 'http://example.openstatus.dev/feed/rss'
      const pageFeeds = openstatus.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('updates', { format: 'rss' })).toBe(expected)
    })

    it('should return undefined without a page', () => {
      const value = {}
      const feedUrl = openstatus.feeds.getFeedUrl('updates', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a status page with the format in its hint', () => {
      const value = 'https://status.example.com/'
      const expected: FeedEntry = {
        uri: 'https://status.example.com/feed/atom',
        hint: { key: 'openstatus:updates', format: 'atom' },
      }
      const pageFeeds = openstatus.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('updates', { format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = openstatus.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [openstatus])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed on openstatus.dev over https', () => {
      const value = 'https://example.openstatus.dev/feed/rss'

      expect(getMainFeedUrl(value, [openstatus])).toBe(value)
    })

    it('should keep a feed on the short domain', () => {
      const value = 'https://example.stpg.dev/feed/atom'

      expect(getMainFeedUrl(value, [openstatus])).toBe(value)
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://status.example.com/feed/rss'

      expect(getMainFeedUrl(value, [openstatus])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [openstatus])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    const options = { base: [] }

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = openstatus.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
    })

    it('should read the preview image of a status page by its slug', () => {
      const value = 'https://www.openstatus.dev/api/og/page?slug=status'
      const expected = { slug: 'status' }
      const page = openstatus.pages.readUrl(value)

      expect(page?.key).toBe('preview')
      expect(page?.values).toEqual(expected)
    })

    it('should read the preview image with a trailing slash on its path', () => {
      const value = 'https://www.openstatus.dev/api/og/page/?slug=status'
      const expected = { slug: 'status' }
      const page = openstatus.pages.readUrl(value)

      expect(page?.key).toBe('preview')
      expect(page?.values).toEqual(expected)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(openstatus.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://status.example.com/Api/status/summary.json'
      const options = { isAnyHost: true }
      const page = openstatus.pages.readUrl(value, options)

      expect(page?.key).toBe('summary')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
