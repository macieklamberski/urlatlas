import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { opencartJournal } from './opencartJournal.js'

const feedValues: Array<string> = [
  'https://example.com/index.php?route=journal3/blog/feed',
  'https://example.com/index.php?route=journal3/blog.feed',
  'https://example.com/index.php?route=journal2/blog/feed',
  'https://example.com/shop/index.php?route=journal3/blog/feed',
]

const anyHostPageCases: Array<PageCase> = [
  ['https://example.com/', 'store', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/shop/', 'store', { scheme: 'https', host: 'example.com', base: ['shop'] }],
  [
    'https://example.com/shop/index.php?route=common/home',
    'store',
    { scheme: 'https', host: 'example.com', base: ['shop'], file: 'index.php' },
  ],
  ['http://example.com/shop', 'store', { scheme: 'http', host: 'example.com', file: 'shop' }],
]

const refusedPageValues: Array<string> = ['https://example.com/shop/', 'not-a-url']

describe('opencartJournal', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(opencartJournal.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a Journal 3 store', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        version: 'journal3',
      }
      const expected = 'https://example.com/index.php?route=journal3/blog/feed'

      expect(opencartJournal.feeds.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the blog feed of a Journal 2 store', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        version: 'journal2',
      }
      const expected = 'https://example.com/index.php?route=journal2/blog/feed'

      expect(opencartJournal.feeds.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the blog feed of a store under a sub-path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
        version: 'journal3',
      }
      const expected = 'https://example.com/shop/index.php?route=journal3/blog/feed'

      expect(opencartJournal.feeds.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the blog feed under a root without a trailing slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        version: 'journal3',
      }
      const expected = 'https://example.com/index.php?route=journal3/blog/feed'

      expect(opencartJournal.feeds.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the blog feed without a host', () => {
      const value = { version: 'journal3' }
      const feedUrl = opencartJournal.feeds.getFeedUrl('blog', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the Journal 3 blog feed under its slash and its dot route', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
        version: 'journal3',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/shop/index.php?route=journal3/blog/feed',
          'https://example.com/shop/index.php?route=journal3/blog.feed',
        ],
        hint: { key: 'opencart-journal:blog', format: 'rss' },
      }
      const spellings = opencartJournal.feeds.getFeedSpellings('blog', {
        values: value,
        format: 'rss',
      })

      expect(spellings).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the blog feed with its hint at the origin of a store page', () => {
      const value = 'https://example.com/index.php?route=product/category'
      const params = { version: 'journal2' }
      const expected: FeedEntry = {
        uri: 'https://example.com/index.php?route=journal2/blog/feed',
        hint: { key: 'opencart-journal:blog', format: 'rss' },
      }
      const pageFeeds = opencartJournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('blog', { values: params, format: 'rss' })).toEqual(expected)
    })

    it('should build the blog feed under a store root the caller names', () => {
      const value = 'https://example.com/shop/index.php?route=product/category'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
        version: 'journal2',
      }
      const expected = 'https://example.com/shop/index.php?route=journal2/blog/feed'
      const pageFeeds = opencartJournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/blog'
      const params = { version: 'journal3' }
      const expected = 'http://example.com/index.php?route=journal3/blog/feed'
      const pageFeeds = opencartJournal.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(opencartJournal.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for the dot route of a Journal 3 blog feed', () => {
      const value = 'https://example.com/index.php?route=journal3/blog.feed'

      expect(getMainFeedUrl(value, [opencartJournal])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const exactRead = opencartJournal.pages.readUrl(value)

      const page: UrlMatch<string, UrlRow> | undefined = opencartJournal.pages.readUrl(
        value,
        options,
      )

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(opencartJournal.pages.readUrl(value)).toBeUndefined()
      },
    )
  })
})
