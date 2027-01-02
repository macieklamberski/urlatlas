import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { pluxml } from './pluxml.js'

type PluxmlKey = Parameters<typeof pluxml.getFeedUrl>[0]

const feedKeyCases: Array<[string, PluxmlKey]> = [
  ['https://example.com/blog/feed.php?rss', 'posts'],
  ['https://example.com/blog/feed.php?rss/commentaires', 'comments'],
  ['https://example.com/blog/feed.php?rss/commentaires/article30', 'article-comments'],
  ['https://example.com/blog/feed.php?rss/categorie1', 'category'],
  ['https://example.com/blog/feed.php?rss/tag/news', 'tag'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/blog/feed/rss', 'https://example.com/blog/feed.php?rss'],
  [
    'https://example.com/blog/feed/rss/commentaires',
    'https://example.com/blog/feed.php?rss/commentaires',
  ],
  [
    'https://example.com/blog/feed/rss/commentaires/article30',
    'https://example.com/blog/feed.php?rss/commentaires/article30',
  ],
  [
    'https://example.com/blog/feed/rss/categorie1',
    'https://example.com/blog/feed.php?rss/categorie1',
  ],
  ['https://example.com/blog/feed/rss/', 'https://example.com/blog/feed.php?rss'],
  [
    'https://example.com/blog/feed.php?rss%2Fcategorie1=',
    'https://example.com/blog/feed.php?rss/categorie1',
  ],
]

const feedBuildCases: Array<[PluxmlKey, UrlValues, string]> = [
  [
    'posts',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'https://example.com/blog/feed.php?rss',
  ],
  [
    'comments',
    { scheme: 'https', host: 'example.com', base: ['blog'] },
    'https://example.com/blog/feed.php?rss/commentaires',
  ],
  [
    'article-comments',
    { scheme: 'https', host: 'example.com', base: ['blog'], articleId: '30' },
    'https://example.com/blog/feed.php?rss/commentaires/article30',
  ],
  [
    'category',
    { scheme: 'https', host: 'example.com', base: ['blog'], categoryId: '1' },
    'https://example.com/blog/feed.php?rss/categorie1',
  ],
  [
    'tag',
    { scheme: 'https', host: 'example.com', base: ['blog'], tag: 'news' },
    'https://example.com/blog/feed.php?rss/tag/news',
  ],
]

describe('pluxml', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(pluxml.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = pluxml.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it('should return undefined for a path that only starts like a category', () => {
      const value = 'https://example.com/blog/feed/rss/categories'
      const options = { isAnyHost: true }

      expect(pluxml.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a comments path that only starts like an article', () => {
      const value = 'https://example.com/blog/feed/rss/commentaires/articles'
      const options = { isAnyHost: true }

      expect(pluxml.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(pluxml.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(pluxml.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
