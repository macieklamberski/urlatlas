import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { reformal } from './reformal.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.reformal.ru/proj/rss', { key: 'reformal:feedback' }],
  ['http://example.reformal.ru/proj/rss', { key: 'reformal:feedback' }],
  ['https://example.reformal.ru/proj/rss?ia=12345', { key: 'reformal:feedback' }],
  ['http://example.reformal.ru/proj/rss?ia=12345', { key: 'reformal:feedback' }],
  ['https://example.idea.informer.com/proj/rss', { key: 'reformal:feedback' }],
  ['https://example.idea.informer.com/proj/rss?ia=12345', { key: 'reformal:feedback' }],
]

const feedMainUrls = [
  'https://example.reformal.ru/proj/rss',
  'http://example.reformal.ru/proj/rss',
  'https://example.reformal.ru/proj/rss?ia=12345',
  'https://example.idea.informer.com/proj/rss',
]

const feedLeftAloneUrls = [
  'https://example.reformal.ru/proj/?ia=12345',
  'https://example.com/proj/rss',
]

const pageCases: Array<PageCase> = [
  ['https://example.reformal.ru/', 'project', { host: 'example.reformal.ru', scheme: 'https' }],
  [
    'https://example.idea.informer.com/',
    'project',
    { host: 'example.idea.informer.com', scheme: 'https' },
  ],
  [
    'https://example.reformal.ru/proj/?ia=123456',
    'project',
    { host: 'example.reformal.ru', scheme: 'https' },
  ],
  ['http://example.reformal.ru/', 'project', { host: 'example.reformal.ru', scheme: 'http' }],
  [
    'https://example.idea.informer.com/proj/rss',
    'project',
    { host: 'example.idea.informer.com', scheme: 'https' },
  ],
  [
    'http://example.reformal.ru/proj/rss?ia=12345',
    'project',
    { host: 'example.reformal.ru', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://reformal.ru/',
  'https://idea.informer.com/',
  'https://www.idea.informer.com/',
  'https://ideas.example.reformal.ru/',
  'https://example.com/',
  'https://www.reformal.ru/',
  'not-a-url',
]

describe('reformal', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = reformal.feeds.readUrl(value)

      expect(reformal.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for an idea page', () => {
      const value = 'https://example.reformal.ru/proj/?ia=12345'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the project home', () => {
      const value = 'https://example.reformal.ru/'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the rss path outside proj', () => {
      const value = 'https://example.reformal.ru/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://reformal.ru/proj/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.reformal.ru/proj/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the idea.informer.com host', () => {
      const value = 'https://idea.informer.com/proj/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host of idea.informer.com', () => {
      const value = 'https://www.idea.informer.com/proj/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://ideas.example.reformal.ru/proj/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another informer.com host', () => {
      const value = 'https://example.informer.com/proj/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/proj/rss'

      expect(reformal.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feedback feed of the project an idea page is on', () => {
      const value = 'https://example.reformal.ru/proj/?ia=123456'
      const expected = 'https://example.reformal.ru/proj/rss'
      const pageFeeds = reformal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feedback')).toBe(expected)
    })

    it('should build the feedback feed of a project on idea.informer.com', () => {
      const value = 'https://example.idea.informer.com/'
      const expected = 'https://example.idea.informer.com/proj/rss'
      const pageFeeds = reformal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feedback')).toBe(expected)
    })

    it('should keep the scheme of an http project page', () => {
      const value = 'http://example.reformal.ru/'
      const expected = 'http://example.reformal.ru/proj/rss'
      const pageFeeds = reformal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('feedback')).toBe(expected)
    })

    it('should return undefined for the feedback feed without a page', () => {
      expect(reformal.feeds.getFeedUrl('feedback')).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(reformal.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = reformal.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [reformal])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [reformal])).toBeUndefined()
    })

    it('should drop www in front of a project under http', () => {
      const value = 'http://www.example.reformal.ru/proj/rss'
      const expected = 'http://example.reformal.ru/proj/rss'

      expect(getMainFeedUrl(value, [reformal])).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = reformal.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(reformal.pages.readUrl(value)).toBeUndefined()
    })
  })
})
