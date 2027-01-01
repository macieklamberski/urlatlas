import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { wpforo } from './wpforo.js'

type WpforoKey = Parameters<typeof wpforo.getFeedUrl>[0]

const feedKeyCases: Array<[string, WpforoKey]> = [
  ['https://example.com/community/?type=rss2&forum=g', 'topics'],
  ['https://example.com/community/?type=rss2&forum=g&topic=g', 'posts'],
  ['https://example.com/community/?type=rss2&forum=13&topic=0', 'forum'],
  ['https://example.com/community/?type=rss2&forum=13&topic=425', 'topic'],
  ['https://example.com/community/?type=rss2&topic=425', 'topic'],
  ['https://example.com/?type=rss2&forum=g', 'topics'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/community/?type=rss2&topic=g',
    'https://example.com/community/?type=rss2&forum=g&topic=g',
  ],
  [
    'https://example.com/community/announcements?type=rss2&forum=13&topic=0',
    'https://example.com/community/announcements/?type=rss2&forum=13&topic=0',
  ],
  [
    'https://example.com/community/?type=rss2&topic=425',
    'https://example.com/community/?type=rss2&topic=425',
  ],
  [
    'https://example.com/community/?type=rss2&forum=13',
    'https://example.com/community/?type=rss2&forum=13',
  ],
]

const feedBuildCases: Array<[WpforoKey, UrlValues, string]> = [
  [
    'topics',
    { scheme: 'https', host: 'example.com', base: ['community'] },
    'https://example.com/community/?type=rss2&forum=g',
  ],
  [
    'posts',
    { scheme: 'https', host: 'example.com', base: ['community'] },
    'https://example.com/community/?type=rss2&forum=g&topic=g',
  ],
  [
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '13' },
    'https://example.com/community/?type=rss2&forum=13&topic=0',
  ],
  [
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '13', topicId: '425' },
    'https://example.com/community/?type=rss2&forum=13&topic=425',
  ],
  [
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], topicId: '425' },
    'https://example.com/community/?type=rss2&topic=425',
  ],
  ['topics', { scheme: 'https', host: 'example.com' }, 'https://example.com/?type=rss2&forum=g'],
]

describe('wpforo', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(wpforo.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = wpforo.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it('should return undefined for a forum id that is no number', () => {
      const value = 'https://example.com/community/?type=rss2&forum=general&topic=0'
      const options = { isAnyHost: true }

      expect(wpforo.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a topic id that is no number', () => {
      const value = 'https://example.com/community/?type=rss2&topic=latest'
      const options = { isAnyHost: true }

      expect(wpforo.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(wpforo.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(wpforo.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
