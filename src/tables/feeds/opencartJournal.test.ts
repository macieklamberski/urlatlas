import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { opencartJournal } from './opencartJournal.js'

const feedValues: Array<string> = [
  'https://example.com/index.php?route=journal3/blog/feed',
  'https://example.com/index.php?route=journal3/blog.feed',
  'https://example.com/index.php?route=journal2/blog/feed',
  'https://example.com/shop/index.php?route=journal3/blog/feed',
]

describe('opencartJournal', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(opencartJournal.getFeedHint(value)).toBeUndefined()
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

      expect(opencartJournal.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the blog feed of a Journal 2 store', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        version: 'journal2',
      }
      const expected = 'https://example.com/index.php?route=journal2/blog/feed'

      expect(opencartJournal.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the blog feed of a store under a sub-path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
        version: 'journal3',
      }
      const expected = 'https://example.com/shop/index.php?route=journal3/blog/feed'

      expect(opencartJournal.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the blog feed under a root without a trailing slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        version: 'journal3',
      }
      const expected = 'https://example.com/index.php?route=journal3/blog/feed'

      expect(opencartJournal.getFeedUrl('blog', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the dot route alone under the opencart4 variant', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
        version: 'journal3',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/shop/index.php?route=journal3/blog.feed',
        hint: { key: 'opencart-journal:blog', format: 'rss' },
      }
      const entry = opencartJournal.getFeedEntry('blog', {
        values: value,
        format: 'rss',
        variant: 'opencart4',
      })

      expect(entry).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the slash route alone without a variant', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['shop'],
        version: 'journal3',
      }
      const expected: FeedSpellings = {
        uri: 'https://example.com/shop/index.php?route=journal3/blog/feed',
        hint: { key: 'opencart-journal:blog', format: 'rss' },
      }
      const spellings = opencartJournal.getFeedSpellings('blog', {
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
      const pageFeeds = opencartJournal.forSite(value)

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
      const pageFeeds = opencartJournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of the page', () => {
      const value = 'http://example.com/blog'
      const params = { version: 'journal3' }
      const expected = 'http://example.com/index.php?route=journal3/blog/feed'
      const pageFeeds = opencartJournal.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('readUrl', () => {
    it.each(feedValues)('should build %s again from the values it reads', (value) => {
      const feed = opencartJournal.readUrl(value, { isAnyHost: true })

      expect(opencartJournal.getFeedUrl('blog', { values: feed?.values })).toBe(value)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should keep %s as written', (value) => {
      expect(opencartJournal.getMainFeedUrl(value, { isAnyHost: true })).toBe(value)
    })

    it('should return undefined for the dot route on a host the caller does not vouch for', () => {
      const value = 'https://example.com/index.php?route=journal3/blog.feed'

      expect(opencartJournal.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
