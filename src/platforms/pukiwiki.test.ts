import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { pukiwiki } from './pukiwiki.js'

describe('pukiwiki', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on the script of a wiki, which nothing in the URL names', () => {
      const value = 'http://example.com/examplewiki/index.php?cmd=rss'

      expect(pukiwiki.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the directory of a wiki', () => {
      const value = 'https://example.com/?cmd=rss'

      expect(pukiwiki.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a wiki page', () => {
      const value = 'https://example.com/index.php?FrontPage'

      expect(pukiwiki.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent changes feed on the script of a wiki', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const params = {
        root: 'http://example.com/examplewiki/',
        script: 'index.php',
      }
      const expected = 'http://example.com/examplewiki/index.php?cmd=rss'
      const pageFeeds = pukiwiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', params)).toBe(expected)
    })

    it('should build the recent changes feed on the directory of a wiki without a script', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const params = { root: 'http://example.com/examplewiki/' }
      const expected = 'http://example.com/examplewiki/?cmd=rss'
      const pageFeeds = pukiwiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', params)).toBe(expected)
    })

    it('should build the recent changes feed on a wiki at the root of its site', () => {
      const value = 'https://example.com/'
      const params = { root: 'https://example.com/' }
      const expected = 'https://example.com/?cmd=rss'
      const pageFeeds = pukiwiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', params)).toBe(expected)
    })

    it('should build the recent changes feed on the origin of the page without a root', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const expected = 'http://example.com/?cmd=rss'
      const pageFeeds = pukiwiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })

    it('should return undefined for the recent changes feed without a page', () => {
      expect(pukiwiki.feeds.getFeedUrl('recent-changes')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(pukiwiki.feeds.forUrl(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a wiki', () => {
      const value = 'http://example.com/examplewiki/index.php?cmd=rss'

      expect(getMainFeedUrl(value, [pukiwiki])).toBeUndefined()
    })
  })
})
