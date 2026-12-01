import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { yeswiki } from './yeswiki.js'

const feedValues: Array<string> = [
  'https://example.com/?BazaR/rss&id=3',
  'https://example.com/?BazaR/rss',
  'https://example.com/?DerniersChangementsRSS/xml',
  'https://example.com/wiki/?BazaR/rss&id=3',
]

describe('yeswiki', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(yeswiki.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of the entries of a form under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        formId: '3',
      }
      const expected = 'https://example.com/?BazaR/rss&id=3'

      expect(yeswiki.feeds.getFeedUrl('form-entries', { values: value })).toBe(expected)
    })

    it('should build the feed of every entry under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/?BazaR/rss'

      expect(yeswiki.feeds.getFeedUrl('entries', { values: value })).toBe(expected)
    })

    it('should build the feed of recent changes under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/?DerniersChangementsRSS/xml'

      expect(yeswiki.feeds.getFeedUrl('recent-changes', { values: value })).toBe(expected)
    })

    it('should build a feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['wiki'],
      }
      const expected = 'https://example.com/wiki/?DerniersChangementsRSS/xml'

      expect(yeswiki.feeds.getFeedUrl('recent-changes', { values: value })).toBe(expected)
    })

    it('should keep one slash after a root that ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['33.bordeaux'],
      }
      const expected = 'https://example.com/33.bordeaux/?BazaR/rss'

      expect(yeswiki.feeds.getFeedUrl('entries', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/?BazaR/rss'

      expect(yeswiki.feeds.getFeedUrl('entries', { values: value })).toBe(expected)
    })

    it('should return undefined for the form entries feed without a form id', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }

      expect(yeswiki.feeds.getFeedUrl('form-entries', { values: value })).toBeUndefined()
    })

    it('should return undefined for the entries feed without a host', () => {
      const value = {}

      expect(yeswiki.feeds.getFeedUrl('entries', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of the entries of a form with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        formId: '3',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/?BazaR/rss&id=3',
        hint: { key: 'yeswiki:form-entries' },
      }

      expect(yeswiki.feeds.getFeedEntry('form-entries', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the entries feed at the origin of a wiki page', () => {
      const value = 'https://example.com/?PagePrincipale'
      const expected = 'https://example.com/?BazaR/rss'
      const pageFeeds = yeswiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('entries')).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.org/?PagePrincipale'
      const expected = 'http://example.org/?DerniersChangementsRSS/xml'
      const pageFeeds = yeswiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })

    it('should build the feed of the entries of a form', () => {
      const value = 'https://example.com/?PagePrincipale'
      const params = { formId: '3' }
      const expected = 'https://example.com/?BazaR/rss&id=3'
      const pageFeeds = yeswiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('form-entries', { values: params })).toBe(expected)
    })

    it('should return undefined for the form entries feed without a form id', () => {
      const value = 'https://example.com/?PagePrincipale'
      const params = {}
      const pageFeeds = yeswiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('form-entries', { values: params })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a recent changes feed over http', () => {
      const value = 'http://example.org/?DerniersChangementsRSS/xml'

      expect(getMainFeedUrl(value, [yeswiki])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a page under the install root its session cookie names', () => {
      const value = 'https://example.org/wiki/?PagePrincipale'
      const options = { base: '/wiki/' }
      const expected = {
        scheme: 'https',
        host: 'example.org',
        base: ['wiki'],
      }
      const page: UrlMatch<string, UrlRow> | undefined = yeswiki.pages.readUrl(value, options)

      expect(page?.key).toBe('site')
      expect(page?.values).toEqual(expected)
    })

    it('should read a page at the root of its host', () => {
      const value = 'https://example.org/?BazaR&vue=consulter'
      const options = { base: '/' }
      const expected = {
        scheme: 'https',
        host: 'example.org',
      }
      const page = yeswiki.pages.readUrl(value, options)

      expect(page?.values).toEqual(expected)
    })

    it('should return undefined for a page outside the install root', () => {
      const value = 'https://example.org/other/?PagePrincipale'
      const options = { base: '/wiki/' }

      expect(yeswiki.pages.readUrl(value, options)).toBeUndefined()
    })
  })
})
