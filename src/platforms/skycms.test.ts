import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { skycms } from './skycms.js'

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/2503/miasto-i-gmina.html',
    'page',
    { pageId: '2503', slug: 'miasto-i-gmina', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/2571/ogloszenia.html?page=2',
    'page',
    { pageId: '2571', slug: 'ogloszenia', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/13206/strefa-przedsiebiorcy.html',
    'page',
    { pageId: '13206', slug: 'strefa-przedsiebiorcy', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/3467/lista-kanalow-rss.html',
    'rss-list',
    { pageId: '3467', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/cms/public/image/default/bip_v4/favicon/favicon-32x32.png',
    'template',
    { template: 'bip_v4', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/clients/cms_example/image/default/bip/logo.png',
    'template',
    { client: 'example', template: 'bip', scheme: 'https', host: 'example.com' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com/xml/2503/miasto-i-gmina.html',
  'https://example.com/rss/2503/miasto-i-gmina.html',
  'https://example.com/cms/public/image/default/portal/logo.png',
  'not-a-url',
]

describe('skycms', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a page feed, which names no platform', () => {
      const value = 'https://example.com/rss/2503/miasto-i-gmina.html'

      expect(skycms.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page', () => {
      const value = 'https://example.com/2503/miasto-i-gmina.html'

      expect(skycms.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a page', () => {
      const value = 'https://example.com/2503/miasto-i-gmina.html'
      const params = {
        pageId: '2503',
        slug: 'miasto-i-gmina',
      }
      const expected = 'https://example.com/rss/2503/miasto-i-gmina.html'
      const pageFeeds = skycms.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme and host of an http page', () => {
      const value = 'http://bip.example.org/2571/ogloszenia.html?page=2'
      const params = {
        pageId: '2571',
        slug: 'ogloszenia',
      }
      const expected = 'http://bip.example.org/rss/2571/ogloszenia.html'
      const pageFeeds = skycms.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should encode a non-ASCII slug', () => {
      const value = 'https://example.com/'
      const params = {
        pageId: '2503',
        slug: 'zażółć',
      }
      const expected = 'https://example.com/rss/2503/za%C5%BC%C3%B3%C5%82%C4%87.html'
      const pageFeeds = skycms.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for a page without a slug', () => {
      const value = 'https://example.com/'
      const params = { pageId: '2503' }
      const pageFeeds = skycms.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined without a page', () => {
      const value = {
        pageId: '2503',
        slug: 'miasto-i-gmina',
      }

      expect(skycms.feeds.getFeedUrl('page', { values: value, format: 'rss' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a page with the format in its hint', () => {
      const value = 'https://example.com/2503/miasto-i-gmina.html'
      const params = {
        pageId: '2503',
        slug: 'miasto-i-gmina',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss/2503/miasto-i-gmina.html',
        hint: { key: 'skycms:page', format: 'rss' },
      }
      const pageFeeds = skycms.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('page', { values: params, format: 'rss' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a page feed', () => {
      const value = 'http://example.com/rss/2503/miasto-i-gmina.html'

      expect(getMainFeedUrl(value, [skycms])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = skycms.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(skycms.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/3467/Lista-kanalow-rss.html'
      const options = { isAnyHost: true }
      const page = skycms.pages.readUrl(value, options)

      expect(page?.key).toBe('rss-list')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
