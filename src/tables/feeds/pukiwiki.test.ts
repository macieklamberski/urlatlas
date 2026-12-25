import { describe, expect, it } from 'bun:test'
import { pukiwiki } from './pukiwiki.js'

describe('pukiwiki', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on the script of a wiki, which nothing in the URL names', () => {
      const value = 'http://example.com/examplewiki/index.php?cmd=rss'

      expect(pukiwiki.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the directory of a wiki', () => {
      const value = 'https://example.com/?cmd=rss'

      expect(pukiwiki.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a wiki page', () => {
      const value = 'https://example.com/index.php?FrontPage'

      expect(pukiwiki.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent changes feed on the script of a wiki', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const params = {
        scheme: 'http',
        host: 'example.com',
        base: ['examplewiki'],
        script: 'index.php',
      }
      const expected = 'http://example.com/examplewiki/index.php?cmd=rss'
      const pageFeeds = pukiwiki.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', { values: params })).toBe(expected)
    })

    it('should build the recent changes feed on the directory of a wiki without a script', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const params = {
        scheme: 'http',
        host: 'example.com',
        base: ['examplewiki'],
      }
      const expected = 'http://example.com/examplewiki/?cmd=rss'
      const pageFeeds = pukiwiki.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', { values: params })).toBe(expected)
    })

    it('should build the recent changes feed on a wiki at the root of its site', () => {
      const value = 'https://example.com/'
      const params = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/?cmd=rss'
      const pageFeeds = pukiwiki.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', { values: params })).toBe(expected)
    })

    it('should build the recent changes feed on the origin of the page without a host', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const expected = 'http://example.com/?cmd=rss'
      const pageFeeds = pukiwiki.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a wiki', () => {
      const value = 'http://example.com/examplewiki/index.php?cmd=rss'

      expect(pukiwiki.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
