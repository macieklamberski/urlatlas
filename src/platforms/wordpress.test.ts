import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedFormat } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { wordpress } from './wordpress.js'

const feedValues: Array<string> = [
  'https://example.com/feed/',
  'https://example.com/?feed=rss2',
  'https://example.com/comments/feed/atom/',
  'https://example.com/category/news/feed/',
  'https://example.wordpress.com/feed/',
  'https://example.wordpress.com/?feed=atom',
  'https://example.wordpress.com/tag/news/feed/rdf/',
  'https://example.edublogs.org/2024/06/hello-world/feed/',
]

const archiveFeedCases: Array<[string, FeedFormat, string]> = [
  ['category', 'rss', 'https://example.com/category/news/feed/'],
  ['category', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['category', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['tag', 'rss', 'https://example.com/category/news/feed/'],
  ['tag', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['tag', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['author', 'rss', 'https://example.com/category/news/feed/'],
  ['author', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['author', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['date-archive', 'rss', 'https://example.com/category/news/feed/'],
  ['date-archive', 'atom', 'https://example.com/category/news/feed/atom/'],
  ['date-archive', 'rdf', 'https://example.com/category/news/feed/rdf/'],
  ['post-comments', 'rss', 'https://example.com/category/news/feed/'],
  ['post-comments', 'atom', 'https://example.com/category/news/feed/atom/'],
]

const siteSpellingCases: Array<[string, FeedFormat, FeedEntry]> = [
  [
    'posts',
    'rss',
    {
      uri: [
        'https://example.com/feed/',
        'https://example.com/?feed=rss',
        'https://example.com/feed/rss2/',
        'https://example.com/?feed=rss2',
      ],
      hint: { key: 'wordpress:posts', format: 'rss' },
    },
  ],
  [
    'posts',
    'atom',
    {
      uri: ['https://example.com/feed/atom/', 'https://example.com/?feed=atom'],
      hint: { key: 'wordpress:posts', format: 'atom' },
    },
  ],
  [
    'posts',
    'rdf',
    {
      uri: ['https://example.com/feed/rdf/', 'https://example.com/?feed=rdf'],
      hint: { key: 'wordpress:posts', format: 'rdf' },
    },
  ],
  [
    'comments',
    'rss',
    {
      uri: [
        'https://example.com/comments/feed/',
        'https://example.com/comments/feed/rss2/',
        'https://example.com/?feed=comments-rss2',
      ],
      hint: { key: 'wordpress:comments', format: 'rss' },
    },
  ],
  [
    'comments',
    'atom',
    {
      uri: ['https://example.com/comments/feed/atom/', 'https://example.com/?feed=comments-atom'],
      hint: { key: 'wordpress:comments', format: 'atom' },
    },
  ],
]

const pageSpellingCases: Array<[string, FeedFormat, FeedEntry]> = [
  [
    'category',
    'rss',
    {
      uri: [
        'https://example.com/category/news/local/feed/',
        'https://example.com/category/news/local/?feed=rss',
        'https://example.com/category/news/local/feed/rss2/',
        'https://example.com/category/news/local/?feed=rss2',
      ],
      hint: { key: 'wordpress:category', format: 'rss' },
    },
  ],
  [
    'tag',
    'atom',
    {
      uri: [
        'https://example.com/category/news/local/feed/atom/',
        'https://example.com/category/news/local/?feed=atom',
      ],
      hint: { key: 'wordpress:tag', format: 'atom' },
    },
  ],
  [
    'author',
    'rdf',
    {
      uri: [
        'https://example.com/category/news/local/feed/rdf/',
        'https://example.com/category/news/local/?feed=rdf',
      ],
      hint: { key: 'wordpress:author', format: 'rdf' },
    },
  ],
  [
    'date-archive',
    'rss',
    {
      uri: [
        'https://example.com/category/news/local/feed/',
        'https://example.com/category/news/local/?feed=rss',
        'https://example.com/category/news/local/feed/rss2/',
        'https://example.com/category/news/local/?feed=rss2',
      ],
      hint: { key: 'wordpress:date-archive', format: 'rss' },
    },
  ],
  [
    'post-comments',
    'rss',
    {
      uri: [
        'https://example.com/category/news/local/feed/',
        'https://example.com/category/news/local/?feed=rss',
        'https://example.com/category/news/local/feed/rss2/',
        'https://example.com/category/news/local/?feed=rss2',
      ],
      hint: { key: 'wordpress:post-comments', format: 'rss' },
    },
  ],
  [
    'post-comments',
    'atom',
    {
      uri: [
        'https://example.com/category/news/local/feed/atom/',
        'https://example.com/category/news/local/?feed=atom',
      ],
      hint: { key: 'wordpress:post-comments', format: 'atom' },
    },
  ],
]

describe('wordpress', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(wordpress.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/feed/'

      expect(wordpress.feeds.getFeedUrl('posts', value, 'rss')).toBe(expected)
    })

    it('should build the Atom posts feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/feed/atom/'

      expect(wordpress.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should build the RDF posts feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/feed/rdf/'

      expect(wordpress.feeds.getFeedUrl('posts', value, 'rdf')).toBe(expected)
    })

    it('should build the posts feed under a root with a site path', () => {
      const value = { root: 'http://example.org/blog/' }
      const expected = 'http://example.org/blog/feed/atom/'

      expect(wordpress.feeds.getFeedUrl('posts', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the posts feed without a root', () => {
      const value = {}

      expect(wordpress.feeds.getFeedUrl('posts', value, 'rss')).toBeUndefined()
    })

    it('should build the RSS comments feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/comments/feed/'

      expect(wordpress.feeds.getFeedUrl('comments', value, 'rss')).toBe(expected)
    })

    it('should build the Atom comments feed of a site', () => {
      const value = { root: 'https://example.com' }
      const expected = 'https://example.com/comments/feed/atom/'

      expect(wordpress.feeds.getFeedUrl('comments', value, 'atom')).toBe(expected)
    })

    it.each(archiveFeedCases)(
      'should build the %s feed of a page as %s',
      (key, format, expected) => {
        const value = {
          root: 'https://example.com',
          path: '/category/news',
        }

        expect(wordpress.feeds.getFeedUrl(key, value, format)).toBe(expected)
      },
    )

    it('should build the feed of a nested category path without its leading slash', () => {
      const value = {
        root: 'https://example.com',
        path: 'category/news/local',
      }
      const expected = 'https://example.com/category/news/local/feed/'

      expect(wordpress.feeds.getFeedUrl('category', value, 'rss')).toBe(expected)
    })

    it('should keep a percent-encoded category path as written', () => {
      const value = {
        root: 'https://example.com',
        path: '/category/caf%C3%A9',
      }
      const expected = 'https://example.com/category/caf%C3%A9/feed/atom/'

      expect(wordpress.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should encode a category path with spaces and non-ASCII letters', () => {
      const value = {
        root: 'https://example.com',
        path: '/category/café au lait',
      }
      const expected = 'https://example.com/category/caf%C3%A9%20au%20lait/feed/atom/'

      expect(wordpress.feeds.getFeedUrl('category', value, 'atom')).toBe(expected)
    })

    it('should return undefined for the category feed without a path', () => {
      const value = { root: 'https://example.com' }

      expect(wordpress.feeds.getFeedUrl('category', value, 'rss')).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom feed of a tag with its hint and format', () => {
      const value = {
        root: 'https://example.com',
        path: '/tag/news',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/tag/news/feed/atom/',
        hint: {
          key: 'wordpress:tag',
          format: 'atom',
        },
      }

      expect(wordpress.feeds.getFeedEntry('tag', value, 'atom')).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it.each(siteSpellingCases)(
      'should return every spelling of the site %s feed as %s',
      (key, format, expected) => {
        const value = { root: 'https://example.com' }

        expect(wordpress.feeds.getFeedSpellings(key, value, format)).toEqual(expected)
      },
    )

    it.each(pageSpellingCases)(
      'should return every spelling of the %s feed of a page as %s',
      (key, format, expected) => {
        const value = {
          root: 'https://example.com',
          path: '/category/news/local',
        }

        expect(wordpress.feeds.getFeedSpellings(key, value, format)).toEqual(expected)
      },
    )

    it('should keep the http scheme of a root in every spelling', () => {
      const value = { root: 'http://example.org' }
      const expected: FeedEntry = {
        uri: ['http://example.org/feed/atom/', 'http://example.org/?feed=atom'],
        hint: {
          key: 'wordpress:posts',
          format: 'atom',
        },
      }

      expect(wordpress.feeds.getFeedSpellings('posts', value, 'atom')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.wordpress.com/2024/06/hello-world/'
      const expected = 'https://example.wordpress.com/feed/atom/'
      const pageFeeds = wordpress.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', {}, 'atom')).toBe(expected)
    })

    it('should build the category feed under a root passed for a page', () => {
      const value = 'https://example.com/blog/2024/'
      const params = {
        root: 'https://example.com/blog',
        path: '/category/news',
      }
      const expected = 'https://example.com/blog/category/news/feed/'
      const pageFeeds = wordpress.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('category', params, 'rss')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an alias spelling of the posts feed', () => {
      const value = 'https://example.wordpress.com/?feed=rss2'

      expect(getMainFeedUrl(value, [wordpress])).toBeUndefined()
    })
  })
})
