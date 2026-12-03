import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { duckWebcomics } from './duckWebcomics.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['https://theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['http://theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
  ['http://www.theduckwebcomics.com/hats/rss/', { key: 'duck-webcomics:comic' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.theduckwebcomics.com/Alice_Tales/rss/', { key: 'duck-webcomics:comic' }],
  ['https://theduckwebcomics.com/hats/rss', { key: 'duck-webcomics:comic' }],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.theduckwebcomics.com/Alice_Tales/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'https://www.theduckwebcomics.com/Alice_Tales/1234567/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'https://theduckwebcomics.com/Alice_Tales',
    'comic',
    { host: 'theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'https://www.theduckwebcomics.com/AlIcE/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'AlIcE', scheme: 'https' },
  ],
  [
    'https://theduckwebcomics.com/Alice_Tales/1234567/',
    'comic',
    { host: 'theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'https' },
  ],
  [
    'http://www.theduckwebcomics.com/Alice_Tales/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'Alice_Tales', scheme: 'http' },
  ],
  [
    'https://www.theduckwebcomics.com/alice_tales/',
    'comic',
    { host: 'www.theduckwebcomics.com', comic: 'alice_tales', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.theduckwebcomics.com/favicon.ico',
  'https://www.theduckwebcomics.com/',
  'https://example.com/Alice_Tales/',
  'not-a-url',
]

describe('duckWebcomics', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = duckWebcomics.feeds.readUrl(value)

      expect(duckWebcomics.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a comic page', () => {
      const value = 'https://www.theduckwebcomics.com/hats/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a strip page', () => {
      const value = 'https://www.theduckwebcomics.com/HaTs/4960244/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path with no comic', () => {
      const value = 'https://www.theduckwebcomics.com/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a comic feed', () => {
      const value = 'https://www.theduckwebcomics.com/hats/rss/extra/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another subdomain', () => {
      const value = 'https://m.theduckwebcomics.com/hats/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/hats/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a comic name with a dot', () => {
      const value = 'https://www.theduckwebcomics.com/favicon.ico/rss/'

      expect(duckWebcomics.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(duckWebcomics.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the comic feed on the host of a strip page', () => {
      const value = 'https://theduckwebcomics.com/Alice_Tales/1234567/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'https://theduckwebcomics.com/alice_tales/rss/'
      const pageFeeds = duckWebcomics.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should keep the scheme and the www host of an http page', () => {
      const value = 'http://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'http://www.theduckwebcomics.com/alice_tales/rss/'
      const pageFeeds = duckWebcomics.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should write the comic in lowercase', () => {
      const value = 'https://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected = 'https://www.theduckwebcomics.com/alice_tales/rss/'
      const pageFeeds = duckWebcomics.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBe(expected)
    })

    it('should return undefined for a page without a comic', () => {
      const value = 'https://www.theduckwebcomics.com/'
      const pageFeeds = duckWebcomics.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic')).toBeUndefined()
    })

    it('should return undefined for a comic name with a dot', () => {
      const value = 'https://www.theduckwebcomics.com/favicon.ico'
      const params = { comic: 'favicon.ico' }
      const pageFeeds = duckWebcomics.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('comic', { values: params })).toBeUndefined()
    })

    it('should return undefined for a comic without the page of the site', () => {
      const value = { comic: 'Alice_Tales' }

      expect(duckWebcomics.feeds.getFeedUrl('comic', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the comic feed with its hint', () => {
      const value = 'https://www.theduckwebcomics.com/Alice_Tales/'
      const params = { comic: 'Alice_Tales' }
      const expected: FeedEntry = {
        uri: 'https://www.theduckwebcomics.com/alice_tales/rss/',
        hint: { key: 'duck-webcomics:comic' },
      }
      const pageFeeds = duckWebcomics.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('comic', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write the comic of a feed in lowercase', () => {
      const value = 'https://www.theduckwebcomics.com/Alice_Tales/rss/'
      const expected = 'https://www.theduckwebcomics.com/alice_tales/rss/'

      expect(getMainFeedUrl(value, [duckWebcomics])).toBe(expected)
    })

    it('should keep a comic feed on the www host over https', () => {
      const value = 'https://www.theduckwebcomics.com/hats/rss/'

      expect(getMainFeedUrl(value, [duckWebcomics])).toBe(value)
    })

    it('should keep a comic feed on the bare host over http', () => {
      const value = 'http://theduckwebcomics.com/hats/rss/'

      expect(getMainFeedUrl(value, [duckWebcomics])).toBe(value)
    })

    it('should write a comic feed without the trailing slash as its main URL', () => {
      const value = 'http://www.theduckwebcomics.com/hats/rss'
      const expected = 'http://www.theduckwebcomics.com/hats/rss/'

      expect(getMainFeedUrl(value, [duckWebcomics])).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = duckWebcomics.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(duckWebcomics.pages.readUrl(value)).toBeUndefined()
    })
  })
})
