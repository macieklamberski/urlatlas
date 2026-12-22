import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { textpattern } from './textpattern.js'

const feedValues: Array<string> = [
  'https://example.com/rss',
  'https://example.com/atom',
  'https://example.com/rss?section=articles',
  'https://example.com/atom?category=news',
  'https://example.com/blog/rss',
]

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/robots.txt', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/articles/1/hello',
    'section',
    { scheme: 'https', host: 'example.com', section: 'articles' },
  ],
  [
    'https://example.com/a%20b/',
    'section',
    { scheme: 'https', host: 'example.com', section: 'a b' },
  ],
  [
    'https://example.com/category',
    'section',
    { scheme: 'https', host: 'example.com', section: 'category' },
  ],
  [
    'https://example.com/category/News%20Items/',
    'category',
    { scheme: 'https', host: 'example.com', category: 'News Items' },
  ],
  [
    'https://example.com/index.php?c=news',
    'category',
    { scheme: 'https', host: 'example.com', category: 'news' },
  ],
  [
    'https://example.com/?c=news&s=articles',
    'category',
    { scheme: 'https', host: 'example.com', category: 'news' },
  ],
  [
    'https://example.com/index.php?s=articles',
    'section',
    { scheme: 'https', host: 'example.com', section: 'articles' },
  ],
  [
    'https://example.com/author/alice/',
    'author',
    { scheme: 'https', host: 'example.com', author: 'alice' },
  ],
  [
    'https://example.com/file_download/3/notes.zip',
    'download',
    { scheme: 'https', host: 'example.com', id: '3' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Category/news',
    'category',
    { category: 'news', scheme: 'https', host: 'example.com' },
  ],
]

const feedPageCases: Array<PageCase> = [
  [
    'https://example.com/rss?category=advisories',
    'category',
    {
      category: 'advisories',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/atom?category=advisories',
    'category',
    {
      category: 'advisories',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/rss?section=articles',
    'section',
    {
      section: 'articles',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/atom?section=articles',
    'section',
    {
      section: 'articles',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  ['https://example.com/rss', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/atom', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/rss/',
    'site',
    {
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/rss/?category=news',
    'category',
    {
      category: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/rss/?section=news',
    'section',
    {
      section: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/atom/',
    'site',
    {
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/atom/?category=news',
    'category',
    {
      category: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
  [
    'https://example.com/atom/?section=news',
    'section',
    {
      section: 'news',
      host: 'example.com',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/rss?category=advisories', 'https://example.com/?c=advisories'],
  ['https://example.com/atom?category=advisories', 'https://example.com/?c=advisories'],
  ['https://example.com/rss?section=articles', 'https://example.com/?s=articles'],
  ['https://example.com/atom?section=articles', 'https://example.com/?s=articles'],
  ['https://example.com/rss', 'https://example.com/'],
  ['https://example.com/atom', 'https://example.com/'],
  ['https://example.com/rss/', 'https://example.com/'],
  ['https://example.com/rss/?category=news', 'https://example.com/?c=news'],
  ['https://example.com/rss?limit=5&area=link', 'https://example.com/'],
]

describe('textpattern', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(textpattern.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss'

      expect(textpattern.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/atom'

      expect(textpattern.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the posts feed under a base with a site path', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/atom'

      expect(textpattern.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should keep the http scheme of a root', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        base: ['blog'],
      }
      const expected = 'http://example.org/blog/rss'

      expect(textpattern.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the RSS feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/rss?section=articles'

      expect(textpattern.feeds.getFeedUrl('section', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/atom?section=articles'

      expect(textpattern.feeds.getFeedUrl('section', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'news',
      }
      const expected = 'https://example.com/rss?category=news'

      expect(textpattern.feeds.getFeedUrl('category', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom feed of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'news',
      }
      const expected = 'https://example.com/atom?category=news'

      expect(textpattern.feeds.getFeedUrl('category', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS posts feed with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss',
        hint: {
          key: 'textpattern:posts',
          format: 'rss',
        },
      }

      expect(textpattern.feeds.getFeedEntry('posts', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the Atom feed of a section with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'articles',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/atom?section=articles',
        hint: {
          key: 'textpattern:section',
          format: 'atom',
        },
      }

      expect(textpattern.feeds.getFeedEntry('section', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the RSS feed of a category with its hint and format', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss?category=news',
        hint: {
          key: 'textpattern:category',
          format: 'rss',
        },
      }

      expect(textpattern.feeds.getFeedEntry('category', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('forSite', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const expected = 'https://example.com/rss'
      const pageFeeds = textpattern.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { format: 'rss' })).toBe(expected)
    })

    it('should build the section feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const params = { section: 'articles' }
      const expected = 'https://example.com/atom?section=articles'
      const pageFeeds = textpattern.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('section', { values: params, format: 'atom' })).toBe(expected)
    })

    it('should build the posts feed under a base passed for a page', () => {
      const value = 'https://example.com/blog/articles/1/welcome'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
      }
      const expected = 'https://example.com/blog/atom'
      const pageFeeds = textpattern.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'atom' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/rss'

      expect(getMainFeedUrl(value, [textpattern])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(textpattern.pages, [value, key, params], false, { isAnyHost: true })
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(textpattern.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      expectRead(textpattern.pages, [value, key, params], false, { base: [] })
    })

    it('should read a page under a site root on a sub-path', () => {
      const value = 'https://example.com/blog/articles/1/hello'
      const options = { base: '/blog' }
      const page: UrlMatch<string, UrlRow> | undefined = textpattern.pages.readUrl(value, options)

      expect(page?.key).toBe('section')
      expect(page?.values).toEqual({
        scheme: 'https',
        host: 'example.com',
        base: ['blog'],
        section: 'articles',
      })
    })

    it('should return undefined for a page outside the site root', () => {
      const value = 'https://example.com/articles/1/hello'
      const options = { base: '/blog' }

      expect(textpattern.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a page read without a host', () => {
      expect(textpattern.pages.readUrl('https://example.com/articles/1/hello')).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.com/CAtegory/news'
      const options = { isAnyHost: true }
      const page = textpattern.pages.readUrl(value, options)

      expect(page?.key).toBe('category')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)(
        'should read %s as the %s page under its origin',
        (value, key, params) => {
          expectRead(textpattern.pages, [value, key, params], true, { base: [] })
        },
      )
    })
  })
})
