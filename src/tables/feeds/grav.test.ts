import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../../types.js'
import { grav } from './grav.js'

const feedValues: Array<string> = [
  'https://example.com/blog.rss',
  'https://example.com/blog.atom',
  'https://example.com/.rss',
  'https://example.com/.atom',
]

describe('grav', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(grav.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page', () => {
      const value = 'https://example.com/blog'

      expect(grav.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a page', () => {
      const value = 'https://example.com/blog'
      const params = { path: 'blog' }
      const expected = 'https://example.com/blog.rss'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a page', () => {
      const value = 'https://example.com/blog'
      const params = { path: 'blog' }
      const expected = 'https://example.com/blog.atom'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a page below another page', () => {
      const value = 'https://example.com/blog/2024'
      const params = { path: 'blog/2024' }
      const expected = 'https://example.com/blog/2024.rss'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should drop the slashes around a path', () => {
      const value = 'https://example.com/blog/'
      const params = { path: '/blog/' }
      const expected = 'https://example.com/blog.rss'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of the site root without a path', () => {
      const value = 'https://example.com/'
      const params = {}
      const expected = 'https://example.com/.rss'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of the site root without a path', () => {
      const value = 'https://example.com/'
      const params = {}
      const expected = 'https://example.com/.atom'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of the site root for a path of only a slash', () => {
      const value = 'https://example.com/'
      const params = { path: '/' }
      const expected = 'https://example.com/.rss'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://example.org/blog'
      const params = { path: 'blog' }
      const expected = 'http://example.org/blog.atom'
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a page under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.org',
        base: ['site'],
        path: 'blog',
      }
      const expected = 'https://example.org/site/blog.rss'

      expect(grav.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a page with its hint', () => {
      const value = 'https://example.com/blog'
      const params = { path: 'blog' }
      const expected: FeedEntry = {
        uri: 'https://example.com/blog.atom',
        hint: { key: 'grav:page', format: 'atom' },
      }
      const pageFeeds = grav.forSite(value)

      expect(pageFeeds?.getFeedEntry('page', { values: params, format: 'atom' })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a site', () => {
      const value = 'http://example.com/blog.rss'

      expect(grav.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
