import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { pukiwiki } from './pukiwiki.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'http://example.com/wiki/skin/pukiwiki.css',
    'skin-stylesheet',
    { scheme: 'http', host: 'example.com', base: ['wiki'] },
  ],
  [
    'http://example.com/skin/pukiwiki.css.php?charset=Shift_JIS',
    'skin-stylesheet',
    { scheme: 'http', host: 'example.com' },
  ],
  [
    'http://example.com/css/pukiwiki.css',
    'stylesheet',
    { scheme: 'http', host: 'example.com', base: ['css'] },
  ],
  ['http://example.com/pukiwiki.css.php', 'stylesheet', { scheme: 'http', host: 'example.com' }],
  [
    'http://example.com/wiki/skin/default.css',
    'skin',
    { scheme: 'http', host: 'example.com', base: ['wiki'] },
  ],
  ['http://example.com/wiki/FrontPage/', 'page', { scheme: 'http', host: 'example.com' }],
  ['http://example.com/wiki/', 'page', { scheme: 'http', host: 'example.com' }],
  ['http://example.com/wiki/FrontPage', 'page', { scheme: 'http', host: 'example.com' }],
  [
    'http://example.com/wiki/dtm.php?FrontPage',
    'script',
    { scheme: 'http', host: 'example.com', base: ['wiki'], script: 'dtm.php' },
  ],
  [
    'http://example.com/wiki/dtm.php',
    'script',
    { scheme: 'http', host: 'example.com', base: ['wiki'], script: 'dtm.php' },
  ],
  ['https://example.com/', 'script', { scheme: 'https', host: 'example.com' }],
  [
    'http://example.com/index.php',
    'script',
    { scheme: 'http', host: 'example.com', script: 'index.php' },
  ],
  ['http://example.org/', 'script', { scheme: 'http', host: 'example.org' }],
  [
    'http://example.com/examplewiki/index.php?FrontPage',
    'script',
    { scheme: 'http', host: 'example.com', base: ['examplewiki'], script: 'index.php' },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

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
        scheme: 'http',
        host: 'example.com',
        base: ['examplewiki'],
        script: 'index.php',
      }
      const expected = 'http://example.com/examplewiki/index.php?cmd=rss'
      const pageFeeds = pukiwiki.feeds.forSite(value)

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
      const pageFeeds = pukiwiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', { values: params })).toBe(expected)
    })

    it('should build the recent changes feed on a wiki at the root of its site', () => {
      const value = 'https://example.com/'
      const params = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/?cmd=rss'
      const pageFeeds = pukiwiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes', { values: params })).toBe(expected)
    })

    it('should build the recent changes feed on the origin of the page without a host', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const expected = 'http://example.com/?cmd=rss'
      const pageFeeds = pukiwiki.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })

    it('should return undefined for the recent changes feed without a page', () => {
      expect(pukiwiki.feeds.getFeedUrl('recent-changes')).toBeUndefined()
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(pukiwiki.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a wiki', () => {
      const value = 'http://example.com/examplewiki/index.php?cmd=rss'

      expect(getMainFeedUrl(value, [pukiwiki])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(pukiwiki.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { isAnyHost: true }

      expect(pukiwiki.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should build the feed of a script page in a folder from its read', () => {
      const value = 'http://example.com/examplewiki/index.php?FrontPage'
      const expected = 'http://example.com/examplewiki/index.php?cmd=rss'
      const page = pukiwiki.pages.readUrl(value, { isAnyHost: true })
      const values = { ...page?.values }

      expect(pukiwiki.feeds.getFeedUrl('recent-changes', { values })).toBe(expected)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'http://example.com/wiki/Skin/pukiwiki.css'
      const options = { isAnyHost: true }
      const page = pukiwiki.pages.readUrl(value, options)

      expect(page?.key).toBe('skin-stylesheet')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
