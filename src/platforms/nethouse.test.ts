import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { nethouse } from './nethouse.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alice.nethouse.ru/posts/rss', { key: 'nethouse:news' }],
  ['https://alice.nethouse.me/posts/rss', { key: 'nethouse:news' }],
  ['https://alice.nethouse.ru/articles/rss', { key: 'nethouse:articles' }],
  ['https://alice.nethouse.me/articles/rss', { key: 'nethouse:articles' }],
  ['http://alice.nethouse.ru/articles/rss', { key: 'nethouse:articles' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['http://alice.nethouse.ru/posts/rss/', { key: 'nethouse:news' }],
  ['http://alice.nethouse.me/articles/rss/', { key: 'nethouse:articles' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = []

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://alice.nethouse.ru/posts/rss/', 'http://alice.nethouse.ru/posts/rss'],
  ['http://alice.nethouse.me/articles/rss/', 'http://alice.nethouse.me/articles/rss'],
]

const feedUnchangedValues: Array<string> = ['http://example.com/posts/rss']

const pageCases: Array<PageCase> = [
  [
    'https://geography.nethouse.ru/',
    'site',
    { site: 'geography', domain: 'nethouse.ru', scheme: 'https' },
  ],
  [
    'https://alice.nethouse.ru/articles',
    'site',
    { site: 'alice', domain: 'nethouse.ru', scheme: 'https' },
  ],
  ['https://bob.nethouse.me/', 'site', { site: 'bob', domain: 'nethouse.me', scheme: 'https' }],
  ['http://alice.nethouse.ru/', 'site', { site: 'alice', domain: 'nethouse.ru', scheme: 'http' }],
  ['https://www.nethouse.ru/', 'platform', { host: 'www.nethouse.ru', scheme: 'https' }],
  ['https://www.nethouse.me/', 'platform', { host: 'www.nethouse.me', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://nethouse.ru/',
  'https://example.com/',
  'not-a-url',
]

const feedMainUrls = [
  'https://alice.nethouse.ru/posts/rss',
  'http://alice.nethouse.ru/posts/rss',
  'https://alice.nethouse.me/articles/rss',
]

describe('nethouse', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = nethouse.feeds.readUrl(value)

      expect(nethouse.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a page of a site', () => {
      const value = 'https://alice.nethouse.ru/articles/223023'

      expect(nethouse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section path without the rss segment', () => {
      const value = 'https://alice.nethouse.ru/posts'

      expect(nethouse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section path under another format', () => {
      const value = 'https://alice.nethouse.ru/posts/atom'

      expect(nethouse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the platform site', () => {
      const value = 'https://www.nethouse.ru/posts/rss'

      expect(nethouse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex', () => {
      const value = 'https://nethouse.ru/posts/rss'

      expect(nethouse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://shop.alice.nethouse.ru/posts/rss'

      expect(nethouse.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the news feed of a custom domain', () => {
      const value = 'https://example.com/posts/rss'

      expect(nethouse.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(nethouse.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the news feed of a site', () => {
      const value = 'https://alice.nethouse.ru/articles/223023'
      const expected = 'https://alice.nethouse.ru/posts/rss'
      const pageFeeds = nethouse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the articles feed of a site', () => {
      const value = 'https://alice.nethouse.ru/articles/223023'
      const expected = 'https://alice.nethouse.ru/articles/rss'
      const pageFeeds = nethouse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('articles')).toBe(expected)
    })

    it('should keep the scheme of an http site on nethouse.me', () => {
      const value = 'http://alice.nethouse.me/'
      const expected = 'http://alice.nethouse.me/posts/rss'
      const pageFeeds = nethouse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('news')).toBe(expected)
    })

    it('should build the articles feed of a site on its own domain', () => {
      const value = 'http://example.com/articles'
      const expected = 'http://example.com/articles/rss'
      const pageFeeds = nethouse.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('articles')).toBe(expected)
    })

    it('should return undefined without the page of a site', () => {
      const value = 'news'

      expect(nethouse.feeds.getFeedUrl(value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the news feed of a site with its hint', () => {
      const value = 'https://alice.nethouse.ru/'
      const expected: FeedEntry = {
        uri: 'https://alice.nethouse.ru/posts/rss',
        hint: { key: 'nethouse:news' },
      }
      const pageFeeds = nethouse.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('news')).toEqual(expected)
    })

    it('should return the articles feed of a site with its hint', () => {
      const value = 'https://alice.nethouse.ru/'
      const expected: FeedEntry = {
        uri: 'https://alice.nethouse.ru/articles/rss',
        hint: { key: 'nethouse:articles' },
      }
      const pageFeeds = nethouse.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('articles')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = nethouse.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [nethouse])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = nethouse.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [nethouse])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [nethouse])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expect(getMainFeedUrl(value, [nethouse])).toBe(expected)
      })
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = nethouse.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(nethouse.pages.readUrl(value)).toBeUndefined()
    })
  })
})
