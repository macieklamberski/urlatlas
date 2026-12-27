import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import type { FeedEntry, FeedSpellings } from '../../types.js'
import { datalifeEngine } from './datalifeEngine.js'

// The feed URLs of a site, with the row and the values both tables read them with.
const anyHostFeedCases: Array<PageCase> = [
  ['https://example.com/rss.xml', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/engine/rss.php', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/index.php?mod=rss', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/news/local/rss.xml',
    'category',
    { category: ['news', 'local'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/engine/rss.php?do=cat&category=news/local',
    'category',
    { categoryPath: 'news/local', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?mod=rss&do=cat&category=news/local',
    'category',
    { categoryPath: 'news/local', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/user/Anna/rss.xml',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/content/user/Anna/rss.xml',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com', base: ['content'] },
  ],
  [
    'https://example.com/engine/rss.php?subaction=allnews&user=Anna',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?mod=rss&subaction=allnews&user=Anna',
    'user',
    { user: 'Anna', scheme: 'https', host: 'example.com' },
  ],
]

describe('datalifeEngine', () => {
  describe('getFeedHint', () => {
    it.each(anyHostFeedCases)(
      'should return undefined for %s, which names no platform',
      (value) => {
        expect(datalifeEngine.getFeedHint(value)).toBeUndefined()
      },
    )
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a site', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/rss.xml'

      expect(datalifeEngine.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.com',
      }
      const expected = 'http://example.com/rss.xml'

      expect(datalifeEngine.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a site under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['content'],
      }
      const expected = 'https://example.com/content/rss.xml'

      expect(datalifeEngine.getFeedUrl('site', { values: value })).toBe(expected)
    })

    it('should build the feed of a nested category', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        category: ['news', 'local'],
      }
      const expected = 'https://example.com/news/local/rss.xml'

      expect(datalifeEngine.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the feed of a category a query names', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        categoryPath: 'news/local',
      }
      const expected = 'https://example.com/engine/rss.php?do=cat&category=news/local'

      expect(datalifeEngine.getFeedUrl('category', { values: value })).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        user: 'Anna',
      }
      const expected = 'https://example.com/user/Anna/rss.xml'

      expect(datalifeEngine.getFeedUrl('user', { values: value })).toBe(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should list the scripts of both versions for a category a query names', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        categoryPath: 'news',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/engine/rss.php?do=cat&category=news',
          'https://example.com/index.php?mod=rss&do=cat&category=news',
        ],
        hint: { key: 'datalife-engine:category' },
      }

      expect(datalifeEngine.getFeedSpellings('category', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a user with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        user: 'Anna',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/user/Anna/rss.xml',
        hint: { key: 'datalife-engine:user' },
      }

      expect(datalifeEngine.getFeedEntry('user', { values: value })).toEqual(expected)
    })
  })

  describe('feeds', () => {
    it.each(anyHostFeedCases)('should read %s as the %s feed on any host', (value, key, params) => {
      const options = { isAnyHost: true }
      const feed = datalifeEngine.readUrl(value, options)

      expect(feed).toEqual(expect.objectContaining({ key, values: params }))
    })
  })
})
