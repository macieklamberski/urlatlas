import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { dokuwiki } from './dokuwiki.js'

const feedValues: Array<string> = [
  'https://example.com/feed.php',
  'https://example.com/wiki/feed.php?ns=manual',
  'https://example.com/feed.php?mode=list&ns=manual',
]

describe('dokuwiki', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(dokuwiki.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent changes feed of a wiki under a root', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/feed.php'

      expect(dokuwiki.feeds.getFeedUrl('recent-changes', value)).toBe(expected)
    })

    it('should drop the trailing slash of a root', () => {
      const value = { root: 'https://example.com/' }
      const expected = 'https://example.com/feed.php'

      expect(dokuwiki.feeds.getFeedUrl('recent-changes', value)).toBe(expected)
    })

    it('should build the recent changes feed under a root with an install path', () => {
      const value = { root: 'https://example.com/tools/dokuwiki/' }
      const expected = 'https://example.com/tools/dokuwiki/feed.php'

      expect(dokuwiki.feeds.getFeedUrl('recent-changes', value)).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org/wiki' }
      const expected = 'http://example.org/wiki/feed.php'

      expect(dokuwiki.feeds.getFeedUrl('recent-changes', value)).toBe(expected)
    })

    it('should return undefined for the recent changes feed without a root', () => {
      const value = {}

      expect(dokuwiki.feeds.getFeedUrl('recent-changes', value)).toBeUndefined()
    })

    it('should build the changes feed of a namespace', () => {
      const value = {
        root: 'https://example.com/wiki/',
        namespace: 'manual',
      }
      const expected = 'https://example.com/wiki/feed.php?ns=manual'

      expect(dokuwiki.feeds.getFeedUrl('namespace', value)).toBe(expected)
    })

    it('should keep the colon of a nested namespace', () => {
      const value = {
        root: 'https://example.com/',
        namespace: 'de:wiki',
      }
      const expected = 'https://example.com/feed.php?ns=de:wiki'

      expect(dokuwiki.feeds.getFeedUrl('namespace', value)).toBe(expected)
    })

    it('should encode a non-ASCII namespace', () => {
      const value = {
        root: 'https://example.com/',
        namespace: 'проекты',
      }
      const expected = 'https://example.com/feed.php?ns=%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D1%8B'

      expect(dokuwiki.feeds.getFeedUrl('namespace', value)).toBe(expected)
    })

    it('should return undefined for the namespace feed without a namespace', () => {
      const value = { root: 'https://example.com/' }

      expect(dokuwiki.feeds.getFeedUrl('namespace', value)).toBeUndefined()
    })

    it('should return undefined for the namespace feed without a root', () => {
      const value = { namespace: 'manual' }

      expect(dokuwiki.feeds.getFeedUrl('namespace', value)).toBeUndefined()
    })

    it('should build the pages feed of a namespace', () => {
      const value = {
        root: 'https://example.com/wiki/',
        namespace: 'manual',
      }
      const expected = 'https://example.com/wiki/feed.php?mode=list&ns=manual'

      expect(dokuwiki.feeds.getFeedUrl('namespace-pages', value)).toBe(expected)
    })

    it('should keep the colon of a nested namespace in its pages feed', () => {
      const value = {
        root: 'https://example.com/',
        namespace: 'de:wiki',
      }
      const expected = 'https://example.com/feed.php?mode=list&ns=de:wiki'

      expect(dokuwiki.feeds.getFeedUrl('namespace-pages', value)).toBe(expected)
    })

    it('should return undefined for the namespace pages feed without a namespace', () => {
      const value = { root: 'https://example.com/' }

      expect(dokuwiki.feeds.getFeedUrl('namespace-pages', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the changes feed of a namespace with its hint', () => {
      const value = {
        root: 'https://example.com/wiki/',
        namespace: 'manual',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/wiki/feed.php?ns=manual',
        hint: { key: 'dokuwiki:namespace' },
      }

      expect(dokuwiki.feeds.getFeedEntry('namespace', value)).toEqual(expected)
    })

    it('should return the pages feed of a namespace with its hint', () => {
      const value = {
        root: 'https://example.com/wiki/',
        namespace: 'manual',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/wiki/feed.php?mode=list&ns=manual',
        hint: { key: 'dokuwiki:namespace-pages' },
      }

      expect(dokuwiki.feeds.getFeedEntry('namespace-pages', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the recent changes feed at the origin of a page', () => {
      const value = 'https://example.com/doku.php?id=start'
      const expected = 'https://example.com/feed.php'
      const pageFeeds = dokuwiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })

    it('should build the namespace feed under a root passed for a page', () => {
      const value = 'https://example.com/wiki/doku.php?id=manual:start'
      const params = {
        root: 'https://example.com/wiki/',
        namespace: 'manual',
      }
      const expected = 'https://example.com/wiki/feed.php?ns=manual'
      const pageFeeds = dokuwiki.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('namespace', params)).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a recent changes feed over http', () => {
      const value = 'http://example.com/feed.php'

      expect(getMainFeedUrl(value, [dokuwiki])).toBeUndefined()
    })
  })
})
