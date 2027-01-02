import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { livestreet } from './livestreet.js'

type LivestreetKey = Parameters<typeof livestreet.getFeedUrl>[0]

const feedKeyCases: Array<[string, LivestreetKey]> = [
  ['https://example.com/rss/index/', 'posts'],
  ['https://example.com/rss/new/', 'new-posts'],
  ['https://example.com/rss/allcomments/', 'comments'],
  ['https://example.com/rss/comments/1115/', 'topic-comments'],
  ['https://example.com/rss/blog/events/', 'blog'],
  ['https://example.com/rss/tag/yamaha/', 'tag'],
  ['https://example.com/rss/personal_blog/', 'personal-blogs'],
  ['https://example.com/rss/personal_blog/alice/', 'user'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/rss/', 'https://example.com/rss/index/'],
  ['https://example.com/rss/blog/events', 'https://example.com/rss/blog/events/'],
]

const feedBuildCases: Array<[LivestreetKey, UrlValues, string]> = [
  ['posts', { scheme: 'https', host: 'example.com' }, 'https://example.com/rss/index/'],
  ['new-posts', { scheme: 'https', host: 'example.com' }, 'https://example.com/rss/new/'],
  ['comments', { scheme: 'https', host: 'example.com' }, 'https://example.com/rss/allcomments/'],
  [
    'topic-comments',
    { scheme: 'https', host: 'example.com', topicId: '1115' },
    'https://example.com/rss/comments/1115/',
  ],
  [
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'events' },
    'https://example.com/rss/blog/events/',
  ],
  [
    'tag',
    { scheme: 'https', host: 'example.com', tag: 'yamaha' },
    'https://example.com/rss/tag/yamaha/',
  ],
  [
    'personal-blogs',
    { scheme: 'https', host: 'example.com' },
    'https://example.com/rss/personal_blog/',
  ],
  [
    'user',
    { scheme: 'https', host: 'example.com', username: 'alice' },
    'https://example.com/rss/personal_blog/alice/',
  ],
]

describe('livestreet', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(livestreet.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = livestreet.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(livestreet.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(livestreet.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
