import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import type { FeedFormat } from '../../types.js'
import { serendipity } from './serendipity.js'

type SerendipityKey = Parameters<typeof serendipity.getFeedUrl>[0]

const feedKeyCases: Array<[string, SerendipityKey]> = [
  ['https://example.com/blog/index.php?/feeds/index.rss2', 'posts'],
  ['https://example.com/blog/index.php?/feeds/atom10.xml', 'posts'],
  ['https://example.com/blog/index.php?/feeds/comments.rss2', 'comments'],
  ['https://example.com/blog/index.php?/feeds/comments.atom', 'comments'],
  ['https://example.com/blog/index.php?/feeds/trackbacks.rss2', 'trackbacks'],
  ['https://example.com/blog/index.php?/feeds/categories/2-Development.rss', 'category'],
  ['https://example.com/blog/rss.php?version=2.0&category=2', 'category'],
  ['https://example.com/blog/index.php?/feeds/authors/3-Alice-Smith.rss', 'author'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/blog/feeds/index.rss2/',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'https://example.com/blog/index.php?/feeds/index.rss2',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'https://example.com/blog/feeds/index.rss2',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'https://example.com/blog/feeds/index.rss1',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'https://example.com/blog/feeds/index.rss',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'https://example.com/blog/index.php?url=/feeds/index.rss2',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'https://example.com/blog/rss.php?version=2.0',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'https://example.com/blog/index.php?/feeds/atom10.xml',
    'https://example.com/blog/index.php?/feeds/atom10.xml',
  ],
  [
    'https://example.com/blog/feeds/atom10.xml',
    'https://example.com/blog/index.php?/feeds/atom10.xml',
  ],
  [
    'https://example.com/blog/index.php?/feeds/atom.xml',
    'https://example.com/blog/index.php?/feeds/atom10.xml',
  ],
  [
    'https://example.com/blog/feeds/atom.xml',
    'https://example.com/blog/index.php?/feeds/atom10.xml',
  ],
  [
    'https://example.com/blog/feeds/index.atom',
    'https://example.com/blog/index.php?/feeds/atom10.xml',
  ],
  [
    'https://example.com/blog/rss.php?version=atom1.0',
    'https://example.com/blog/index.php?/feeds/atom10.xml',
  ],
  [
    'https://example.com/blog/index.php?/feeds/comments.rss2',
    'https://example.com/blog/index.php?/feeds/comments.rss2',
  ],
  [
    'https://example.com/blog/feeds/comments.rss2',
    'https://example.com/blog/index.php?/feeds/comments.rss2',
  ],
  [
    'https://example.com/blog/rss.php?version=2.0&type=comments',
    'https://example.com/blog/index.php?/feeds/comments.rss2',
  ],
  [
    'https://example.com/blog/index.php?/feeds/comments.atom',
    'https://example.com/blog/index.php?/feeds/comments.atom',
  ],
  [
    'https://example.com/blog/feeds/comments.atom',
    'https://example.com/blog/index.php?/feeds/comments.atom',
  ],
  [
    'https://example.com/blog/index.php?/feeds/trackbacks.rss2',
    'https://example.com/blog/index.php?/feeds/trackbacks.rss2',
  ],
  [
    'https://example.com/blog/feeds/trackbacks.rss2',
    'https://example.com/blog/index.php?/feeds/trackbacks.rss2',
  ],
  [
    'https://example.com/blog/index.php?/feeds/categories/2-Development.rss',
    'https://example.com/blog/index.php?/feeds/categories/2-Development.rss',
  ],
  [
    'https://example.com/blog/feeds/categories/2-Development.rss',
    'https://example.com/blog/index.php?/feeds/categories/2-Development.rss',
  ],
  [
    'https://example.com/blog/rss.php?category=2',
    'https://example.com/blog/rss.php?version=2.0&category=2',
  ],
  [
    'https://example.com/blog/index.php?/feeds/authors/3-Alice-Smith.rss',
    'https://example.com/blog/index.php?/feeds/authors/3-Alice-Smith.rss',
  ],
  [
    'https://example.com/blog/feeds/authors/3-Alice-Smith.rss',
    'https://example.com/blog/index.php?/feeds/authors/3-Alice-Smith.rss',
  ],
]

const feedBuildCases: Array<[SerendipityKey, UrlValues, FeedFormat, string]> = [
  [
    'posts',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'rss',
    'https://example.com/blog/index.php?/feeds/index.rss2',
  ],
  [
    'posts',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'atom',
    'https://example.com/blog/index.php?/feeds/atom10.xml',
  ],
  [
    'comments',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'rss',
    'https://example.com/blog/index.php?/feeds/comments.rss2',
  ],
  [
    'comments',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'atom',
    'https://example.com/blog/index.php?/feeds/comments.atom',
  ],
  [
    'trackbacks',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'rss',
    'https://example.com/blog/index.php?/feeds/trackbacks.rss2',
  ],
  [
    'category',
    { scheme: 'https', host: 'example.com', base: ['blog'], categoryId: '2', name: 'Development' },
    'rss',
    'https://example.com/blog/index.php?/feeds/categories/2-Development.rss',
  ],
  [
    'category',
    { scheme: 'https', host: 'example.com', base: ['blog'], categoryId: '2' },
    'rss',
    'https://example.com/blog/rss.php?version=2.0&category=2',
  ],
  [
    'author',
    { scheme: 'https', host: 'example.com', base: ['blog'], authorId: '3', name: 'Alice-Smith' },
    'rss',
    'https://example.com/blog/index.php?/feeds/authors/3-Alice-Smith.rss',
  ],
]

describe('serendipity', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(serendipity.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = serendipity.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it('should return undefined for a category feed with a word for its id', () => {
      const value = 'https://example.com/feeds/categories/web-design.rss'
      const options = { isAnyHost: true }

      expect(serendipity.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for an author feed with a word for its id', () => {
      const value = 'https://example.com/feeds/authors/alice-smith.rss'
      const options = { isAnyHost: true }

      expect(serendipity.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a category feed with no name', () => {
      const value = 'https://example.com/feeds/categories/2.rss'
      const options = { isAnyHost: true }

      expect(serendipity.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(serendipity.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, format, expected) => {
      expect(serendipity.getFeedUrl(key, { values: value, format })).toBe(expected)
    })
  })
})
