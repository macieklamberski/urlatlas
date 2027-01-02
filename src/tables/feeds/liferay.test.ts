import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { liferay } from './liferay.js'

type LiferayKey = Parameters<typeof liferay.getFeedUrl>[0]

const feedKeyCases: Array<[string, LiferayKey]> = [
  ['https://example.com/news/-/blogs/rss', 'blogs'],
  ['https://example.com/web/news/-/blogs/rss', 'blogs'],
  ['https://example.com/web/news/-/asset_publisher/g0dC/rss', 'asset-publisher'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/news/-/blogs/rss;jsessionid=0A1B2C',
    'https://example.com/news/-/blogs/rss',
  ],
  ['https://example.com/news/-/blogs/rss/', 'https://example.com/news/-/blogs/rss'],
  [
    'https://example.com/web/news/-/asset_publisher/g0dC/rss;jsessionid=0A1B2C',
    'https://example.com/web/news/-/asset_publisher/g0dC/rss',
  ],
  [
    'https://example.com/web/news/-/asset_publisher/g0dC/rss/',
    'https://example.com/web/news/-/asset_publisher/g0dC/rss',
  ],
]

const feedBuildCases: Array<[LiferayKey, UrlValues, string]> = [
  [
    'blogs',
    { scheme: 'https', host: 'example.com', page: ['news'] },
    'https://example.com/news/-/blogs/rss',
  ],
  [
    'blogs',
    { scheme: 'https', host: 'example.com', page: ['web', 'news'] },
    'https://example.com/web/news/-/blogs/rss',
  ],
  [
    'asset-publisher',
    { scheme: 'https', host: 'example.com', page: ['web', 'news'], instanceId: 'g0dC' },
    'https://example.com/web/news/-/asset_publisher/g0dC/rss',
  ],
]

describe('liferay', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(liferay.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = liferay.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it('should return undefined for a blogs feed at the root of a site', () => {
      const value = 'https://example.com/-/blogs/rss'
      const options = { isAnyHost: true }

      expect(liferay.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(liferay.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(liferay.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
