import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { metroPublisher } from './metroPublisher.js'

type MetroPublisherKey = Parameters<typeof metroPublisher.getFeedUrl>[0]

const feedKeyCases: Array<[string, MetroPublisherKey]> = [
  ['https://example.com/api/rss/content.rss', 'site'],
  ['https://example.com/topics/books/index.rss', 'topic'],
  ['https://example.com/profiles/cuisine-scene/index.rss', 'profile'],
  ['https://example.com/news/index.rss', 'section'],
  ['https://example.com/arts-entertainment/books/index.rss', 'section'],
  ['https://example.com/api/content/55b0a5bc-1c2d-11ef-a3f6-97d79f4a6e13/comments.rss', 'comments'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/api/rss/all.rss', 'https://example.com/api/rss/content.rss'],
]

const feedBuildCases: Array<[MetroPublisherKey, UrlValues, string]> = [
  ['site', { scheme: 'https', host: 'example.com' }, 'https://example.com/api/rss/content.rss'],
  [
    'topic',
    { scheme: 'https', host: 'example.com', topic: 'books' },
    'https://example.com/topics/books/index.rss',
  ],
  [
    'profile',
    { scheme: 'https', host: 'example.com', profile: 'cuisine-scene' },
    'https://example.com/profiles/cuisine-scene/index.rss',
  ],
  [
    'section',
    { scheme: 'https', host: 'example.com', section: ['news'] },
    'https://example.com/news/index.rss',
  ],
  [
    'section',
    { scheme: 'https', host: 'example.com', section: ['arts-entertainment', 'books'] },
    'https://example.com/arts-entertainment/books/index.rss',
  ],
  [
    'comments',
    { scheme: 'https', host: 'example.com', contentId: '55b0a5bc-1c2d-11ef-a3f6-97d79f4a6e13' },
    'https://example.com/api/content/55b0a5bc-1c2d-11ef-a3f6-97d79f4a6e13/comments.rss',
  ],
]

describe('metroPublisher', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(metroPublisher.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = metroPublisher.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(metroPublisher.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(metroPublisher.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
