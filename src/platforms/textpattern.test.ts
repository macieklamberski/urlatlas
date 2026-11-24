import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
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
  ['https://example.com/', 'site', { root: 'https://example.com' }],
  ['https://example.com/robots.txt', 'site', { root: 'https://example.com' }],
  [
    'https://example.com/articles/1/hello',
    'section',
    { root: 'https://example.com', section: 'articles' },
  ],
  ['https://example.com/a%20b/', 'section', { root: 'https://example.com', section: 'a b' }],
  ['https://example.com/category', 'section', { root: 'https://example.com', section: 'category' }],
  [
    'https://example.com/category/News%20Items/',
    'category',
    { root: 'https://example.com', category: 'News Items' },
  ],
  [
    'https://example.com/Category/news',
    'category',
    { root: 'https://example.com', category: 'news' },
  ],
  [
    'https://example.com/index.php?c=news',
    'category',
    { root: 'https://example.com', category: 'news' },
  ],
  [
    'https://example.com/?c=news&s=articles',
    'category',
    { root: 'https://example.com', category: 'news' },
  ],
  [
    'https://example.com/index.php?s=articles',
    'section',
    { root: 'https://example.com', section: 'articles' },
  ],
  ['https://example.com/author/alice/', 'author', { root: 'https://example.com', author: 'alice' }],
  [
    'https://example.com/file_download/3/notes.zip',
    'download',
    { root: 'https://example.com', id: '3' },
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
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/rss'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should build the Atom posts feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/atom'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should build the posts feed under a root with a site path', () => {
      const value = { root: 'https://example.com/blog/' }
      const expected = 'https://example.com/blog/atom'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should keep the http scheme of a root', () => {
      const value = { root: 'http://example.org/blog' }
      const expected = 'http://example.org/blog/rss'

      expect(textpattern.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the posts feed without a root', () => {
      const value = {}

      expect(textpattern.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })

    it('should build the RSS feed of a section', () => {
      const value = {
        root: 'https://example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/rss?section=articles'

      expect(textpattern.feeds.getFeedUrl('section', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a section', () => {
      const value = {
        root: 'https://example.com',
        section: 'articles',
      }
      const expected = 'https://example.com/atom?section=articles'

      expect(textpattern.feeds.getFeedUrl('section', value, 'atom')).toBe(expected)
    })

    it('should encode a non-ASCII section', () => {
      const value = {
        root: 'https://example.com',
        section: 'été',
      }
      const expected = 'https://example.com/rss?section=%C3%A9t%C3%A9'

      expect(textpattern.feeds.getFeedUrl('section', value, 'rss')).toBe(expected)
    })

    it('should return undefined for the section feed without a section', () => {
      const value = { root: 'https://example.com' }

      expect(textpattern.feeds.getFeedUrl('section', value, 'rss')).toBeUndefined()
    })

    it('should build the RSS feed of a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'news',
      }
      const expected = 'https://example.com/rss?category=news'

      expect(textpattern.feeds.getFeedUrl('category', value, 'rss')).toBe(expected)
    })

    it('should build the Atom feed of a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'news',
      }
      const expected = 'https://example.com/atom?category=news'

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should encode the spaces of a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'hope for the future',
      }
      const expected = 'https://example.com/atom?category=hope%20for%20the%20future'

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should encode an ampersand in a category', () => {
      const value = {
        root: 'https://example.com',
        category: 'r&d',
      }
      const expected = 'https://example.com/atom?category=r%26d'

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the category feed without a category', () => {
      const value = { root: 'https://example.com' }

      expect(textpattern.feeds.getFeedUrl('category', value, 'atom')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS posts feed with its hint and format', () => {
      const value = { root: 'https://example.com' }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss',
        hint: {
          key: 'textpattern:posts',
          format: 'rss',
        },
      }

      expect(textpattern.feeds.getFeedEntry('posts', value, 'rss')).toEqual(expected)
    })

    it('should return the Atom feed of a section with its hint and format', () => {
      const value = {
        root: 'https://example.com',
        section: 'articles',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/atom?section=articles',
        hint: {
          key: 'textpattern:section',
          format: 'atom',
        },
      }

      expect(textpattern.feeds.getFeedEntry('section', value, 'atom')).toEqual(expected)
    })

    it('should return the RSS feed of a category with its hint and format', () => {
      const value = {
        root: 'https://example.com',
        category: 'news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/rss?category=news',
        hint: {
          key: 'textpattern:category',
          format: 'rss',
        },
      }

      expect(textpattern.feeds.getFeedEntry('category', value, 'rss')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const expected = 'https://example.com/rss'
      const pageFeeds = textpattern.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', {}, 'rss')).toBe(expected)
    })

    it('should build the section feed at the origin of a page', () => {
      const value = 'https://example.com/articles/1/welcome'
      const params = { section: 'articles' }
      const expected = 'https://example.com/atom?section=articles'
      const pageFeeds = textpattern.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('section', params, 'atom')).toBe(expected)
    })

    it('should build the posts feed under a root passed for a page', () => {
      const value = 'https://example.com/blog/articles/1/welcome'
      const params = { root: 'https://example.com/blog' }
      const expected = 'https://example.com/blog/atom'
      const pageFeeds = textpattern.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', params, 'atom')).toBe(expected)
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
      const options = { root: new URL(value).origin }
      const page: UrlMatch<string, UrlRow> | undefined = textpattern.pages.read(value, options)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it('should read a page under a site root on a sub-path', () => {
      const value = 'https://example.com/blog/articles/1/hello'
      const options = { root: 'https://example.com/blog' }
      const page: UrlMatch<string, UrlRow> | undefined = textpattern.pages.read(value, options)

      expect(page?.key).toBe('section')
      expect(page?.params).toEqual({ root: 'https://example.com/blog', section: 'articles' })
    })

    it('should return undefined for a page outside the site root', () => {
      const value = 'https://example.com/articles/1/hello'
      const options = { root: 'https://example.com/blog' }

      expect(textpattern.pages.read(value, options)).toBeUndefined()
    })

    it('should return undefined for a page read without a root', () => {
      expect(textpattern.pages.read('https://example.com/articles/1/hello')).toBeUndefined()
    })
  })
})
