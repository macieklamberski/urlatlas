import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { buddypress } from './buddypress.js'

type BuddypressKey = Parameters<typeof buddypress.getFeedUrl>[0]

const feedKeyCases: Array<[string, BuddypressKey]> = [
  ['https://example.com/activity/feed/', 'site'],
  ['https://example.com/forum/activity/feed/', 'site'],
  ['https://example.com/members/anna/activity/feed/', 'member'],
  ['https://example.com/members/anna/activity/friends/feed/', 'friends'],
  ['https://example.com/members/anna/activity/groups/feed/', 'member-groups'],
  ['https://example.com/groups/gardening/feed/', 'group'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/activity/feed', 'https://example.com/activity/feed/'],
  [
    'https://example.com/members/anna/activity/feed',
    'https://example.com/members/anna/activity/feed/',
  ],
]

const feedBuildCases: Array<[BuddypressKey, UrlValues, string]> = [
  ['site', { scheme: 'https', host: 'example.com' }, 'https://example.com/activity/feed/'],
  [
    'site',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
    'https://example.com/forum/activity/feed/',
  ],
  [
    'member',
    { scheme: 'https', host: 'example.com', member: 'anna' },
    'https://example.com/members/anna/activity/feed/',
  ],
  [
    'friends',
    { scheme: 'https', host: 'example.com', member: 'anna' },
    'https://example.com/members/anna/activity/friends/feed/',
  ],
  [
    'member-groups',
    { scheme: 'https', host: 'example.com', member: 'anna' },
    'https://example.com/members/anna/activity/groups/feed/',
  ],
  [
    'group',
    { scheme: 'https', host: 'example.com', group: 'gardening' },
    'https://example.com/groups/gardening/feed/',
  ],
]

describe('buddypress', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(buddypress.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = buddypress.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(buddypress.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(buddypress.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
