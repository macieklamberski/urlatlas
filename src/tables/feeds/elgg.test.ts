import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { elgg } from './elgg.js'

type ElggKey = Parameters<typeof elgg.getFeedUrl>[0]

const feedKeyCases: Array<[string, ElggKey]> = [
  ['https://example.com/community/activity?view=rss', 'activity'],
  ['https://example.com/community/groups/profile/131022?view=rss', 'group'],
  ['https://example.com/community/friends/alice?view=rss', 'friends'],
  ['https://example.com/community/blog/all?view=rss', 'section'],
  ['https://example.com/community/groups/all?view=rss', 'section'],
  ['https://example.com/community/blog/owner/alice?view=rss', 'user-section'],
  ['https://example.com/community/bookmarks/group/131022/all?view=rss', 'group-section'],
  ['https://example.com/community/discussion/view/3349356?view=rss', 'entry'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/community/groups/profile/131022/gardeners?view=rss',
    'https://example.com/community/groups/profile/131022?view=rss',
  ],
  [
    'https://example.com/community/discussion/view/3349356/new-beds?view=rss',
    'https://example.com/community/discussion/view/3349356?view=rss',
  ],
  [
    'https://example.com/community/blog/owner/alice/?view=rss',
    'https://example.com/community/blog/owner/alice?view=rss',
  ],
]

const feedBuildCases: Array<[ElggKey, UrlValues, string]> = [
  [
    'activity',
    { scheme: 'https', host: 'example.com', base: ['community'] },
    'https://example.com/community/activity?view=rss',
  ],
  [
    'group',
    { groupId: '131022', scheme: 'https', host: 'example.com', base: ['community'] },
    'https://example.com/community/groups/profile/131022?view=rss',
  ],
  [
    'friends',
    { username: 'alice', scheme: 'https', host: 'example.com', base: ['community'] },
    'https://example.com/community/friends/alice?view=rss',
  ],
  [
    'section',
    { section: 'blog', scheme: 'https', host: 'example.com', base: ['community'] },
    'https://example.com/community/blog/all?view=rss',
  ],
  [
    'section',
    { section: 'groups', scheme: 'https', host: 'example.com', base: ['community'] },
    'https://example.com/community/groups/all?view=rss',
  ],
  [
    'user-section',
    {
      section: 'blog',
      username: 'alice',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
    'https://example.com/community/blog/owner/alice?view=rss',
  ],
  [
    'group-section',
    {
      section: 'bookmarks',
      groupId: '131022',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
    'https://example.com/community/bookmarks/group/131022/all?view=rss',
  ],
  [
    'entry',
    {
      section: 'discussion',
      entryId: '3349356',
      scheme: 'https',
      host: 'example.com',
      base: ['community'],
    },
    'https://example.com/community/discussion/view/3349356?view=rss',
  ],
]

describe('elgg', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(elgg.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = elgg.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it('should return undefined for a page with no feed view', () => {
      const value = 'https://example.com/community/blog/all'
      const options = { isAnyHost: true }

      expect(elgg.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(elgg.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(elgg.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
