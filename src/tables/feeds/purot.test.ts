import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { purot } from './purot.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://example.purot.net/changes/all?mode=rss', { key: 'purot:recent-changes' }],
  ['http://example.purot.net/changes/all?mode=rss', { key: 'purot:recent-changes' }],
  [
    'https://example.purot.net/changes/all?mode=rss&messages=0',
    { key: 'purot:recent-page-changes' },
  ],
  ['https://example.purot.net/changes/all?mode=rss&pages=0', { key: 'purot:recent-discussions' }],
  [
    'https://example.purot.net/changes/examplewiki?mode=rss&messages=0',
    { key: 'purot:page-changes' },
  ],
  [
    'https://example.purot.net/changes/examplewiki?mode=rss&messages=0',
    { key: 'purot:page-changes' },
  ],
  [
    'https://example.purot.net/changes/examplewiki?mode=rss&pages=0',
    { key: 'purot:page-discussions' },
  ],
  ['https://example.purot.net/changes/examplewiki?mode=rss', { key: 'purot:page-activity' }],
  [
    'https://example.purot.net/changes/profile/alice?mode=rss&messages=0',
    { key: 'purot:user-changes' },
  ],
  [
    'https://example.purot.net/changes/profile/alice?mode=rss&pages=0',
    { key: 'purot:user-discussions' },
  ],
  ['https://example.purot.net/changes/profile/alice?mode=rss', { key: 'purot:user-activity' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.purot.net/changes/all?mode=rss&messages=0',
    'https://example.purot.net/changes/all?mode=rss&messages=0',
  ],
  [
    'https://example.purot.net/changes/examplewiki?mode=rss&messages=0',
    'https://example.purot.net/changes/examplewiki?mode=rss&messages=0',
  ],
  [
    'https://example.purot.net/changes/examplewiki?pages=0&mode=rss',
    'https://example.purot.net/changes/examplewiki?mode=rss&pages=0',
  ],
]

const feedMainUrls = [
  'https://example.purot.net/changes/all?mode=rss',
  'http://example.purot.net/changes/all?mode=rss',
  'https://example.purot.net/changes/all?mode=rss&pages=0',
  'https://example.purot.net/changes/examplewiki?mode=rss&pages=0',
  'https://example.purot.net/changes/examplewiki?mode=rss',
  'https://example.purot.net/changes/profile/alice?mode=rss&pages=0',
  'https://example.purot.net/changes/profile/alice?mode=rss',
  'https://example.purot.net/changes/all?mode=rss&messages=0',
  'https://example.purot.net/changes/examplewiki?mode=rss&messages=0',
  'https://example.purot.net/changes/profile/alice?mode=rss&messages=0',
]

const feedLeftAloneUrls = [
  'https://example.purot.net/changes/examplewiki',
  'https://example.com/changes/all?mode=rss&messages=0',
]

describe('purot', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(purot, [value, expected], false)
    })

    it('should return undefined for a changes page', () => {
      const value = 'https://example.purot.net/changes/examplewiki'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the changes page of the wiki', () => {
      const value = 'https://example.purot.net/changes/all'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a wiki page', () => {
      const value = 'https://example.purot.net/examplewiki'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a changes path in another mode', () => {
      const value = 'https://example.purot.net/changes/all?mode=atom'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user feed', () => {
      const value = 'https://example.purot.net/changes/profile/alice/extra?mode=rss'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://purot.net/changes/all?mode=rss'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.purot.net/changes/all?mode=rss'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://wiki.example.purot.net/changes/all?mode=rss'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/changes/all?mode=rss'

      expect(purot.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent changes feed of the wiki a page is on', () => {
      const value = 'https://example.purot.net/examplewiki'
      const expected = 'https://example.purot.net/changes/all?mode=rss'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })

    it('should build the recent page changes feed of a wiki', () => {
      const value = 'https://example.purot.net/'
      const expected = 'https://example.purot.net/changes/all?mode=rss&messages=0'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-page-changes')).toBe(expected)
    })

    it('should build the recent discussions feed of a wiki', () => {
      const value = 'https://example.purot.net/'
      const expected = 'https://example.purot.net/changes/all?mode=rss&pages=0'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-discussions')).toBe(expected)
    })

    it('should build the changes feed of a page', () => {
      const value = 'https://example.purot.net/examplewiki'
      const params = { page: 'examplewiki' }
      const expected = 'https://example.purot.net/changes/examplewiki?mode=rss&messages=0'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-changes', { values: params })).toBe(expected)
    })

    it('should build the discussions feed of a page', () => {
      const value = 'https://example.purot.net/examplewiki'
      const params = { page: 'examplewiki' }
      const expected = 'https://example.purot.net/changes/examplewiki?mode=rss&pages=0'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-discussions', { values: params })).toBe(expected)
    })

    it('should build the activity feed of a page', () => {
      const value = 'https://example.purot.net/examplewiki'
      const params = { page: 'examplewiki' }
      const expected = 'https://example.purot.net/changes/examplewiki?mode=rss'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-activity', { values: params })).toBe(expected)
    })

    it('should build the changes feed of a user', () => {
      const value = 'https://example.purot.net/'
      const params = { user: 'alice' }
      const expected = 'https://example.purot.net/changes/profile/alice?mode=rss&messages=0'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('user-changes', { values: params })).toBe(expected)
    })

    it('should build the discussions feed of a user', () => {
      const value = 'https://example.purot.net/'
      const params = { user: 'alice' }
      const expected = 'https://example.purot.net/changes/profile/alice?mode=rss&pages=0'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('user-discussions', { values: params })).toBe(expected)
    })

    it('should build the activity feed of a user', () => {
      const value = 'https://example.purot.net/'
      const params = { user: 'alice' }
      const expected = 'https://example.purot.net/changes/profile/alice?mode=rss'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('user-activity', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http wiki', () => {
      const value = 'http://example.purot.net/'
      const expected = 'http://example.purot.net/changes/all?mode=rss'
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the activity feed of a page with its hint', () => {
      const value = 'https://example.purot.net/examplewiki'
      const params = { page: 'examplewiki' }
      const expected: FeedEntry = {
        uri: 'https://example.purot.net/changes/examplewiki?mode=rss',
        hint: { key: 'purot:page-activity' },
      }
      const pageFeeds = purot.forSite(value)

      expect(pageFeeds?.getFeedEntry('page-activity', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(purot, [value, value], false)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(purot, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(purot.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
