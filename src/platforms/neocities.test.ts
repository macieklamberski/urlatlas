import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { neocities } from './neocities.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://neocities.org/site/alice.rss', { key: 'neocities:updates' }],
  ['http://neocities.org/site/alice.rss', { key: 'neocities:updates' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.neocities.org/site/alice.rss', { key: 'neocities:updates' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://neocities.org/site/alice.rss', 'https://neocities.org/site/alice.rss'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.neocities.org/site/alice.rss', 'https://neocities.org/site/alice.rss'],
  ['http://www.neocities.org/site/alice.rss', 'https://neocities.org/site/alice.rss'],
]

const pageCases: Array<PageCase> = [
  ['https://neocities.org/site/example-site', 'site', { username: 'example-site' }],
  ['https://example-site.neocities.org/', 'site', { username: 'example-site' }],
  ['https://static.neocities.org/', 'site', { username: 'static' }],
  ['https://example-site.neocities.org/about.html', 'site', { username: 'example-site' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.neocities.org/site/example-site', 'site', { username: 'example-site' }],
  ['https://neocities.org/Site/example-site', 'site', { username: 'example-site' }],
]

const refusedPageValues: Array<string> = [
  'https://www.example-site.neocities.org/',
  'https://neocities.org/browse',
  'https://www.neocities.org/',
  'https://blog.example-site.neocities.org/',
  'https://example.com/site/example-site',
  'https://neocities.org/',
  'https://example.com/',
  'not-a-url',
]

describe('neocities', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = neocities.feeds.readUrl(value)

      expect(neocities.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://neocities.org/site/alice'

      expect(neocities.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file outside the site path', () => {
      const value = 'https://neocities.org/alice.rss'

      expect(neocities.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a site file with another extension', () => {
      const value = 'https://neocities.org/site/alice.atom'

      expect(neocities.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed file on a site subdomain', () => {
      const value = 'https://alice.neocities.org/site/alice.rss'

      expect(neocities.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/site/alice.rss'

      expect(neocities.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(neocities.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = neocities.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [neocities])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a feed already on neocities.org over https', () => {
      const value = 'https://neocities.org/site/alice.rss'

      expect(getMainFeedUrl(value, [neocities])).toBe(value)
    })

    it('should return undefined for a feed file on a site subdomain', () => {
      const value = 'http://alice.neocities.org/site/alice.rss'

      expect(getMainFeedUrl(value, [neocities])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [neocities])).toBe(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the updates feed of a site', () => {
      const value = neocities.feeds.getFeedUrl('updates', { values: { username: 'example-site' } })
      const expected = 'https://neocities.org/site/example-site.rss'

      expect(value).toBe(expected)
    })

    it('should encode a space in a site name', () => {
      const value = neocities.feeds.getFeedUrl('updates', { values: { username: 'example site' } })
      const expected = 'https://neocities.org/site/example%20site.rss'

      expect(value).toBe(expected)
    })

    it('should return undefined for an updates feed without a site name', () => {
      const value = neocities.feeds.getFeedUrl('updates')

      expect(value).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = neocities.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(neocities.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://neocities.org/Site/example-site'
      const page = neocities.pages.readUrl(value)

      expect(page?.key).toBe('site')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = neocities.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
