import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
import { grav } from './grav.js'

const feedValues: Array<string> = [
  'https://example.com/blog.rss',
  'https://example.com/blog.atom',
  'https://example.com/.rss',
  'https://example.com/.atom',
]

const rootPageCases: Array<PageCase> = [
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/post',
    'page',
    { path: ['blog', 'post'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/docs/page.html?x=1',
    'page',
    { path: ['docs', 'page'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/page:2',
    'page',
    { path: ['blog'], n: '2', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/page:2', 'home', { n: '2', scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog', 'page', { path: ['blog'], scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog/', 'page', { path: ['blog'], scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blog/page:2/',
    'page',
    { path: ['blog'], n: '2', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/page:2/', 'home', { n: '2', scheme: 'https', host: 'example.com' }],
]

const assetPageCases: Array<PageCase> = [
  [
    'https://getgrav.org/user/themes/quark/css/theme.min.css?v=1',
    'asset',
    { scheme: 'https', host: 'getgrav.org' },
  ],
  [
    'https://example.com/site/user/plugins/markdown-notices/assets/notices.css',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['site'] },
  ],
  [
    'http://example.org/user/themes/quark/js/scripts.js',
    'asset',
    { scheme: 'http', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('grav', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(grav.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page', () => {
      const value = 'https://example.com/blog'

      expect(grav.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS feed of a page', () => {
      const value = 'https://example.com/blog'
      const params = { path: 'blog' }
      const expected = 'https://example.com/blog.rss'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a page', () => {
      const value = 'https://example.com/blog'
      const params = { path: 'blog' }
      const expected = 'https://example.com/blog.atom'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of a page below another page', () => {
      const value = 'https://example.com/blog/2024'
      const params = { path: 'blog/2024' }
      const expected = 'https://example.com/blog/2024.rss'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should drop the slashes around a path', () => {
      const value = 'https://example.com/blog/'
      const params = { path: '/blog/' }
      const expected = 'https://example.com/blog.rss'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should encode a space in a path', () => {
      const value = 'https://example.com/'
      const params = { path: 'my blog' }
      const expected = 'https://example.com/my%20blog.atom'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of the site root without a path', () => {
      const value = 'https://example.com/'
      const params = {}
      const expected = 'https://example.com/.rss'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of the site root without a path', () => {
      const value = 'https://example.com/'
      const params = {}
      const expected = 'https://example.com/.atom'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the feed of the site root for a path of only a slash', () => {
      const value = 'https://example.com/'
      const params = { path: '/' }
      const expected = 'https://example.com/.rss'
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page', { values: params, format: 'rss' })).toBe(expected)
    })

    it('should keep the scheme of an http site', () => {
      const value = 'http://example.org/blog'
      const params = { path: 'blog' }
      const expected = 'http://example.org/blog.atom'
      const pageFeeds = grav.feeds.forSite(value)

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

      expect(grav.feeds.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the page feed without a page', () => {
      const value = { path: 'blog' }

      expect(grav.feeds.getFeedUrl('page', { values: value, format: 'rss' })).toBeUndefined()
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
      const pageFeeds = grav.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('page', { values: params, format: 'atom' })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should return undefined for a URL that does not parse', () => {
      const value = 'not-a-url'

      expect(grav.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a feed on a site', () => {
      const value = 'http://example.com/blog.rss'

      expect(getMainFeedUrl(value, [grav])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/blog/Page:2'
      const options = { base: [] }
      const page = grav.pages.readUrl(value, options)

      expect(page?.key).toBe('page')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        const options = { base: [] }
        const page: UrlMatch<string, UrlRow> | undefined = grav.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it.each(assetPageCases)(
      'should read %s as the %s of a theme or a plugin under its base',
      (value, key, params) => {
        const options = { isAnyHost: true }
        const page: UrlMatch<string, UrlRow> | undefined = grav.pages.readUrl(value, options)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
        expect(page?.isLenientMatch).not.toBe(true)
      },
    )

    it('should read a page with a trailing slash on any host as the page, not a base', () => {
      const value = 'https://example.com/blog/'
      const options = { isAnyHost: true }
      const expected = {
        path: ['blog'],
        scheme: 'https',
        host: 'example.com',
      }
      const page: UrlMatch<string, UrlRow> | undefined = grav.pages.readUrl(value, options)

      expect(page?.key).toBe('page')
      expect(page?.values).toEqual(expected)
    })

    it('should read a page under the user folder outside themes and plugins as a page', () => {
      const value = 'https://example.com/user/pages/01.home'
      const options = { base: [] }
      const expected = {
        path: ['user', 'pages', '01.home'],
        scheme: 'https',
        host: 'example.com',
      }
      const page: UrlMatch<string, UrlRow> | undefined = grav.pages.readUrl(value, options)

      expect(page?.key).toBe('page')
      expect(page?.values).toEqual(expected)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(grav.pages.readUrl(value, options)).toBeUndefined()
    })
  })
})
