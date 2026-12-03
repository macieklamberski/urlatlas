import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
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

const pageCases: Array<PageCase> = [
  [
    'https://example.purot.net/examplewiki',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
  ['https://example.purot.net/', 'wiki', { wiki: 'example', domain: 'purot.net', scheme: 'https' }],
  [
    'https://example.purot.net/Examplewiki',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
  [
    'https://example.purot.net/profile/alice',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
  [
    'http://example.purot.net/profile/alice',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'http' },
  ],
  [
    'https://example.purot.net/changes/all?mode=rss',
    'wiki',
    { wiki: 'example', domain: 'purot.net', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.example.purot.net/',
  'https://purot.net/',
  'https://www.purot.net/',
  'https://example.com/',
  'https://example.com/examplewiki',
  'not-a-url',
]

describe('purot', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = purot.feeds.readUrl(value)

      expect(purot.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a changes page', () => {
      const value = 'https://example.purot.net/changes/examplewiki'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the changes page of the wiki', () => {
      const value = 'https://example.purot.net/changes/all'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a wiki page', () => {
      const value = 'https://example.purot.net/examplewiki'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a changes path in another mode', () => {
      const value = 'https://example.purot.net/changes/all?mode=atom'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a user feed', () => {
      const value = 'https://example.purot.net/changes/profile/alice/extra?mode=rss'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the apex domain', () => {
      const value = 'https://purot.net/changes/all?mode=rss'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the www host', () => {
      const value = 'https://www.purot.net/changes/all?mode=rss'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on a nested subdomain', () => {
      const value = 'https://wiki.example.purot.net/changes/all?mode=rss'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/changes/all?mode=rss'

      expect(purot.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the recent changes feed of the wiki a page is on', () => {
      const value = 'https://example.purot.net/examplewiki'
      const expected = 'https://example.purot.net/changes/all?mode=rss'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })

    it('should build the recent page changes feed of a wiki', () => {
      const value = 'https://example.purot.net/'
      const expected = 'https://example.purot.net/changes/all?mode=rss&messages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-page-changes')).toBe(expected)
    })

    it('should build the recent discussions feed of a wiki', () => {
      const value = 'https://example.purot.net/'
      const expected = 'https://example.purot.net/changes/all?mode=rss&pages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-discussions')).toBe(expected)
    })

    it('should build the changes feed of a page', () => {
      const value = 'https://example.purot.net/examplewiki'
      const params = { page: 'examplewiki' }
      const expected = 'https://example.purot.net/changes/examplewiki?mode=rss&messages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-changes', { values: params })).toBe(expected)
    })

    it('should build the discussions feed of a page', () => {
      const value = 'https://example.purot.net/examplewiki'
      const params = { page: 'examplewiki' }
      const expected = 'https://example.purot.net/changes/examplewiki?mode=rss&pages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-discussions', { values: params })).toBe(expected)
    })

    it('should build the activity feed of a page', () => {
      const value = 'https://example.purot.net/examplewiki'
      const params = { page: 'examplewiki' }
      const expected = 'https://example.purot.net/changes/examplewiki?mode=rss'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-activity', { values: params })).toBe(expected)
    })

    it('should encode non-ASCII letters in a page id', () => {
      const value = 'https://example.purot.net/'
      const params = { page: 'pääsivu' }
      const expected = 'https://example.purot.net/changes/p%C3%A4%C3%A4sivu?mode=rss&messages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-changes', { values: params })).toBe(expected)
    })

    it('should encode a space in a page id a feed link read decoded', () => {
      const value = 'https://example.purot.net/'
      const params = { page: 'kevat juhla' }
      const expected = 'https://example.purot.net/changes/kevat%20juhla?mode=rss&messages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-changes', { values: params })).toBe(expected)
    })

    it('should encode a slash in a page id a feed link read decoded', () => {
      const value = 'https://example.purot.net/'
      const params = { page: 'a/b' }
      const expected = 'https://example.purot.net/changes/a%2Fb?mode=rss&messages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-changes', { values: params })).toBe(expected)
    })

    it('should keep a page id that is already encoded', () => {
      const value = 'https://example.purot.net/'
      const params = { page: 'p%C3%A4%C3%A4sivu' }
      const expected = 'https://example.purot.net/changes/p%C3%A4%C3%A4sivu?mode=rss&messages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-changes', { values: params })).toBe(expected)
    })

    it('should build the changes feed of a user', () => {
      const value = 'https://example.purot.net/'
      const params = { user: 'alice' }
      const expected = 'https://example.purot.net/changes/profile/alice?mode=rss&messages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user-changes', { values: params })).toBe(expected)
    })

    it('should build the discussions feed of a user', () => {
      const value = 'https://example.purot.net/'
      const params = { user: 'alice' }
      const expected = 'https://example.purot.net/changes/profile/alice?mode=rss&pages=0'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user-discussions', { values: params })).toBe(expected)
    })

    it('should build the activity feed of a user', () => {
      const value = 'https://example.purot.net/'
      const params = { user: 'alice' }
      const expected = 'https://example.purot.net/changes/profile/alice?mode=rss'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user-activity', { values: params })).toBe(expected)
    })

    it('should keep the scheme of an http wiki', () => {
      const value = 'http://example.purot.net/'
      const expected = 'http://example.purot.net/changes/all?mode=rss'
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('recent-changes')).toBe(expected)
    })

    it('should return undefined for the page changes feed without a page', () => {
      const value = 'https://example.purot.net/'
      const params = {}
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('page-changes', { values: params })).toBeUndefined()
    })

    it('should return undefined for the user activity feed without a user', () => {
      const value = 'https://example.purot.net/'
      const params = {}
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('user-activity', { values: params })).toBeUndefined()
    })

    it('should return undefined for the recent changes feed without a page', () => {
      expect(purot.feeds.getFeedUrl('recent-changes')).toBeUndefined()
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
      const pageFeeds = purot.feeds.forSite(value)

      expect(pageFeeds?.getFeedEntry('page-activity', { values: params })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      const exactRead = purot.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [purot])).toBe(value)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = purot.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [purot])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [purot])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = purot.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(purot.pages.readUrl(value)).toBeUndefined()
    })
  })
})
