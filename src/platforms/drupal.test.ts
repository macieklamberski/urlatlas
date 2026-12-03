import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { drupal } from './drupal.js'

const feedValues: Array<string> = [
  'https://example.com/rss.xml',
  'https://example.com/site/rss.xml',
]

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/site/node/1', 'site', { scheme: 'https', host: 'example.com' }],
  ['http://example.com:8080/node/1', 'site', { scheme: 'http', host: 'example.com:8080' }],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('drupal', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(drupal.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a site under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site under a base with a base path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/rss.xml'

      expect(drupal.feeds.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should return undefined for the site feed without a host', () => {
      const value = {}

      expect(drupal.feeds.getFeedUrl('site', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a site with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/site/rss.xml',
        hint: { key: 'drupal:site' },
      }

      expect(drupal.feeds.getFeedEntry('site', { values: value })).toEqual(expected)
    })
  })

  describe('forSite', () => {
    it('should build the feed at the origin of a page', () => {
      const value = 'https://example.com/node/1'
      const expected = 'https://example.com/rss.xml'
      const feedUrl = drupal.feeds.forSite(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/'
      const expected = 'http://example.org/rss.xml'
      const feedUrl = drupal.feeds.forSite(value)?.getFeedUrl('site')

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed under a base passed for a page', () => {
      const value = 'https://example.com/site/node/1'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/rss.xml'
      const feedUrl = drupal.feeds.forSite(value)?.getFeedUrl('site', { values: params })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a site feed over http', () => {
      const value = 'http://example.com/rss.xml'

      expect(getMainFeedUrl(value, [drupal])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }
      const page: UrlMatch<string, UrlRow> | undefined = drupal.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(drupal.pages.readUrl(value, options)).toBeUndefined()
    })
  })
})
