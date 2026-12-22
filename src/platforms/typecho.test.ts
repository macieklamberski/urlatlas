import { describe, expect, it } from 'bun:test'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { typecho } from './typecho.js'

const feedValues = [
  'https://example.com/feed/',
  'https://example.com/feed/atom/',
  'https://example.com/index.php/feed/atom/comments/',
  'https://example.com/feed/archives/13/',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/usr/themes/default/style.css',
    'asset',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blog/usr/themes/default/style.css',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  [
    'https://example.com/blog/usr/plugins/Links/links.js',
    'asset',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
]

const rootPageCases: Array<PageCase> = [
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/page/2/', 'home', { page: '2', scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php/page/2',
    'home',
    { page: '2', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/archives/13/',
    'page',
    { directory: ['archives', '13'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/archives/13.html',
    'page',
    { path: ['archives', '13.html'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/archives/13/',
    'page',
    { directory: ['archives', '13'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/archives/13.html',
    'page',
    { path: ['archives', '13.html'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/page/2/archive',
    'page',
    { path: ['page', '2', 'archive'], scheme: 'https', host: 'example.com' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.com/archives//13/',
    'page',
    { directory: ['archives', '13'], scheme: 'https', host: 'example.com' },
  ],
]

const feedPageCases: Array<PageCase> = [
  ['https://example.com/feed/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/rss/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/atom/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/comments/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/rss/comments/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/atom/comments/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php/feed/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php/feed/rss/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php/feed/atom/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php/feed/comments/',
    'home',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/feed/rss/comments/',
    'home',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/feed/atom/comments/',
    'home',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/feed/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/atom/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/rss/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/atom/category/news/',
    'page',
    {
      directory: ['category', 'news'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/rss/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/feed/atom/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/rss/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/index.php/feed/atom/archives/13.html',
    'page',
    {
      path: ['archives', '13.html'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/feed/', 'https://example.com/'],
  ['https://example.com/feed/rss/', 'https://example.com/'],
  ['https://example.com/feed/atom/', 'https://example.com/'],
  ['https://example.com/feed/comments/', 'https://example.com/'],
  ['https://example.com/feed/rss/comments/', 'https://example.com/'],
  ['https://example.com/feed/atom/comments/', 'https://example.com/'],
  ['https://example.com/index.php/feed/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/rss/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/atom/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/comments/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/rss/comments/', 'https://example.com/index.php'],
  ['https://example.com/index.php/feed/atom/comments/', 'https://example.com/index.php'],
  ['https://example.com/feed/category/news/', 'https://example.com/category/news/'],
  ['https://example.com/feed/rss/category/news/', 'https://example.com/category/news/'],
  ['https://example.com/feed/atom/category/news/', 'https://example.com/category/news/'],
  [
    'https://example.com/index.php/feed/category/news/',
    'https://example.com/index.php/category/news/',
  ],
  [
    'https://example.com/index.php/feed/rss/category/news/',
    'https://example.com/index.php/category/news/',
  ],
  [
    'https://example.com/index.php/feed/atom/category/news/',
    'https://example.com/index.php/category/news/',
  ],
  ['https://example.com/feed/archives/13.html', 'https://example.com/archives/13.html'],
  ['https://example.com/feed/rss/archives/13.html', 'https://example.com/archives/13.html'],
  ['https://example.com/feed/atom/archives/13.html', 'https://example.com/archives/13.html'],
  [
    'https://example.com/index.php/feed/archives/13.html',
    'https://example.com/index.php/archives/13.html',
  ],
  [
    'https://example.com/index.php/feed/rss/archives/13.html',
    'https://example.com/index.php/archives/13.html',
  ],
  [
    'https://example.com/index.php/feed/atom/archives/13.html',
    'https://example.com/index.php/archives/13.html',
  ],
]

describe('typecho', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(typecho.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/'

      expect(typecho.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS 1.0 posts feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/rss/'

      expect(typecho.feeds.getFeedUrl('posts', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom posts feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/feed/atom/'

      expect(typecho.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS comments feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/comments/'

      expect(typecho.feeds.getFeedUrl('comments', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS 1.0 comments feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/rss/comments/'

      expect(typecho.feeds.getFeedUrl('comments', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom comments feed under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/feed/atom/comments/'

      expect(typecho.feeds.getFeedUrl('comments', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a page whose path ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        directory: 'archives/13',
      }
      const expected = 'https://example.com/feed/archives/13/'

      expect(typecho.feeds.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a page whose path ends without a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'archives/13.html',
      }
      const expected = 'https://example.com/feed/archives/13.html'

      expect(typecho.feeds.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS 1.0 feed of a page whose path ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        directory: 'archives/13',
      }
      const expected = 'https://example.com/feed/rss/archives/13/'

      expect(typecho.feeds.getFeedUrl('page', { values: value, format: 'rdf' })).toBe(expected)
    })

    it('should build the Atom feed of a page whose path ends without a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'archives/13.html',
      }
      const expected = 'https://example.com/feed/atom/archives/13.html'

      expect(typecho.feeds.getFeedUrl('page', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should encode a space in a page path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        path: 'archives/hello world.html',
      }
      const expected = 'https://example.com/feed/archives/hello%20world.html'

      expect(typecho.feeds.getFeedUrl('page', { values: value, format: 'rss' })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS posts feed with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected: FeedSpellings = {
        uri: ['https://example.com/blog/feed/', 'https://example.com/blog/index.php/feed/'],
        hint: { key: 'typecho:posts', format: 'rss' },
      }

      expect(typecho.feeds.getFeedSpellings('posts', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the RSS 1.0 comments feed with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/blog/feed/rss/comments/',
          'https://example.com/blog/index.php/feed/rss/comments/',
        ],
        hint: { key: 'typecho:comments', format: 'rdf' },
      }

      expect(typecho.feeds.getFeedSpellings('comments', { values: value, format: 'rdf' })).toEqual(
        expected,
      )
    })

    it('should return the RSS feed of a page ending in a slash with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        directory: 'archives/13',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/blog/feed/archives/13/',
          'https://example.com/blog/index.php/feed/archives/13/',
        ],
        hint: { key: 'typecho:page', format: 'rss' },
      }

      expect(typecho.feeds.getFeedSpellings('page', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the Atom feed of a page ending without a slash with and without the index script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        path: 'archives/13.html',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/blog/feed/atom/archives/13.html',
          'https://example.com/blog/index.php/feed/atom/archives/13.html',
        ],
        hint: { key: 'typecho:page', format: 'atom' },
      }

      expect(typecho.feeds.getFeedSpellings('page', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed under the origin of the page', () => {
      const value = 'http://example.org/archives/13/'
      const expected: FeedSpellings = {
        uri: ['http://example.org/feed/', 'http://example.org/index.php/feed/'],
        hint: { key: 'typecho:posts', format: 'rss' },
      }
      const posts = typecho.feeds.forSite(value)?.getFeedSpellings('posts', { format: 'rss' })

      expect(posts).toEqual(expected)
    })

    it('should build the posts feed under a root the caller passes', () => {
      const value = 'http://example.org/blog/archives/13/'
      const params = {
        scheme: 'http',
        host: 'example.org',
        base: ['blog'],
      }
      const expected = 'http://example.org/blog/feed/atom/'
      const feedUrl = typecho.feeds
        .forSite(value)
        ?.getFeedUrl('posts', { values: params, format: 'atom' })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(getMainFeedUrl(value, [typecho])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(typecho.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(typecho.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(typecho.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(rootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(typecho.pages, [value, key, params], false, { base: [] })
      },
    )

    describe('edge spellings', () => {
      it.each(edgeRootPageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          expectRead(typecho.pages, [value, key, params], true, { base: [] })
        },
      )
    })

    it('should read a page under the root its assets name', () => {
      const value = 'https://example.com/blog/category/news/'
      const options = { base: ['blog'] }
      const expected = {
        directory: ['category', 'news'],
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const page = typecho.pages.readUrl(value, options)

      expect(page?.values).toEqual(expected)
    })

    it('should return undefined for a page outside the root its assets name', () => {
      const value = 'https://example.com/other/post.html'
      const options = { base: ['blog'] }

      expect(typecho.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should build the feed of the directory a page names', () => {
      const value = 'https://example.com/index.php/archives/13/'
      const options = { base: [] }
      const page = typecho.pages.readUrl(value, options)
      const expected = 'https://example.com/feed/archives/13/'

      expect(typecho.feeds.getFeedUrl('page', { values: page?.values ?? {}, format: 'rss' })).toBe(
        expected,
      )
    })
  })
})
