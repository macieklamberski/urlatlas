import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase } from './cases.js'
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

    it('should return undefined for the posts feed without a host', () => {
      const value = {}
      const feedUrl = textpattern.feeds.getFeedUrl('posts', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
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

    it('should encode a non-ASCII section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        section: 'été',
      }
      const expected = 'https://example.com/rss?section=%C3%A9t%C3%A9'

      expect(textpattern.feeds.getFeedUrl('section', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the section feed without a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const feedUrl = textpattern.feeds.getFeedUrl('section', { values: value, format: 'rss' })

      expect(feedUrl).toBeUndefined()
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

    it('should encode the spaces of a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'hope for the future',
      }
      const expected = 'https://example.com/atom?category=hope%20for%20the%20future'

      expect(textpattern.feeds.getFeedUrl('category', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should encode an ampersand in a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: 'r&d',
      }
      const expected = 'https://example.com/atom?category=r%26d'

      expect(textpattern.feeds.getFeedUrl('category', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should return undefined for the category feed without a category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const feedUrl = textpattern.feeds.getFeedUrl('category', { values: value, format: 'atom' })

      expect(feedUrl).toBeUndefined()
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
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = textpattern.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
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
          const options = { base: [] }
          const page: UrlMatch<string, UrlRow> | undefined = textpattern.pages.readUrl(
            value,
            options,
          )

          expect(page?.key).toBe(key)
          expect(page?.values).toEqual(params)
        },
      )
    })
  })
})
