import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bangumi } from './bangumi.js'
import type { FeedClaimCase, PageCase } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bgm.tv/feed/user/alice/interests', { key: 'bangumi:collections' }],
  ['https://bangumi.tv/feed/user/alice/interests', { key: 'bangumi:collections' }],
  ['https://bgm.tv/feed/user/alice/timeline', { key: 'bangumi:timeline' }],
  ['https://bangumi.tv/feed/user/alice/timeline', { key: 'bangumi:timeline' }],
  ['https://bgm.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['http://bgm.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['https://bangumi.tv/feed/blog/all', { key: 'bangumi:blog' }],
]

const pageCases: Array<PageCase> = [
  ['https://bgm.tv/user/sai', 'user', { host: 'bgm.tv', username: 'sai', scheme: 'https' }],
  ['https://www.bgm.tv/user/sai', 'user', { host: 'www.bgm.tv', username: 'sai', scheme: 'https' }],
  [
    'https://bangumi.tv/user/animeing',
    'user',
    { host: 'bangumi.tv', username: 'animeing', scheme: 'https' },
  ],
  [
    'https://bgm.tv/user/sai/timeline',
    'user',
    { host: 'bgm.tv', username: 'sai', scheme: 'https' },
  ],
  ['https://bgm.tv/user/Sai', 'user', { host: 'bgm.tv', username: 'Sai', scheme: 'https' }],
  ['https://bgm.tv/subject/253', 'home', { host: 'bgm.tv', scheme: 'https' }],
  ['https://bgm.tv/user/', 'home', { host: 'bgm.tv', scheme: 'https' }],
  ['https://chii.in/user/sai', 'user', { host: 'chii.in', username: 'sai', scheme: 'https' }],
  ['https://bangumi.tv/', 'home', { host: 'bangumi.tv', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://bgm.tv/User/sai', 'user', { host: 'bgm.tv', username: 'sai', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://example.com/user/sai',
  'https://example.com/',
  'not-a-url',
]

describe('bangumi', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = bangumi.feeds.readUrl(value)

      expect(bangumi.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://bgm.tv/user/alice'

      expect(bangumi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path without a feed name', () => {
      const value = 'https://bgm.tv/feed/user/alice'

      expect(bangumi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the API host', () => {
      const value = 'https://api.bgm.tv/feed/blog/all'

      expect(bangumi.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feed/blog/all'

      expect(bangumi.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a host', () => {
      const value = {
        scheme: 'https',
        host: 'bgm.tv',
      }
      const expected = 'https://bgm.tv/feed/blog/all'

      expect(bangumi.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the blog feed on bgm.tv without a host', () => {
      const value = {}
      const expected = 'https://bgm.tv/feed/blog/all'

      expect(bangumi.feeds.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should encode a username that would change the path', () => {
      const value = {
        scheme: 'https',
        host: 'bgm.tv',
        username: 'alice smith/2',
      }
      const expected = 'https://bgm.tv/feed/user/alice%20smith%2F2/timeline'

      expect(bangumi.feeds.getFeedUrl('timeline', { values: value })).toBe(expected)
    })
  })

  describe('forSite', () => {
    it('should build the collections feed on the host of a user page', () => {
      const value = 'https://bgm.tv/user/alice'
      const params = { username: 'alice' }
      const expected = 'https://bgm.tv/feed/user/alice/interests'
      const feedUrl = bangumi.feeds.forSite(value)?.getFeedUrl('collections', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should build the timeline feed on bgm.tv for a page on bangumi.tv', () => {
      const value = 'https://bangumi.tv/user/alice'
      const params = { username: 'alice' }
      const expected = 'https://bgm.tv/feed/user/alice/timeline'
      const feedUrl = bangumi.feeds.forSite(value)?.getFeedUrl('timeline', { values: params })

      expect(feedUrl).toBe(expected)
    })

    it('should return undefined for the timeline feed without a username', () => {
      const value = 'https://bgm.tv/'
      const feedUrl = bangumi.feeds.forSite(value)?.getFeedUrl('timeline')

      expect(feedUrl).toBeUndefined()
    })

    it('should build the blog feed over https for a page over http', () => {
      const value = 'http://bangumi.tv/'
      const expected = 'https://bgm.tv/feed/blog/all'
      const feedUrl = bangumi.feeds.forSite(value)?.getFeedUrl('blog')

      expect(feedUrl).toBe(expected)
    })

    it('should return the blog feed with its hint', () => {
      const value = 'https://bgm.tv/'
      const expected: FeedEntry = {
        uri: 'https://bgm.tv/feed/blog/all',
        hint: { key: 'bangumi:blog' },
      }
      const feedEntry = bangumi.feeds.forSite(value)?.getFeedEntry('blog')

      expect(feedEntry).toEqual(expected)
    })

    it('should return undefined for a value that is no URL', () => {
      const value = 'not a url'

      expect(bangumi.feeds.forSite(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep a blog feed already on its main URL', () => {
      const value = 'https://bgm.tv/feed/blog/all'

      expect(getMainFeedUrl(value, [bangumi])).toBe(value)
    })

    it('should return the bgm.tv URL for a timeline feed on bangumi.tv', () => {
      const value = 'https://bangumi.tv/feed/user/alice/timeline'
      const expected = 'https://bgm.tv/feed/user/alice/timeline'

      expect(getMainFeedUrl(value, [bangumi])).toBe(expected)
    })

    it('should return the https URL for a blog feed over http', () => {
      const value = 'http://bgm.tv/feed/blog/all'
      const expected = 'https://bgm.tv/feed/blog/all'

      expect(getMainFeedUrl(value, [bangumi])).toBe(expected)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://bgm.tv/user/alice'

      expect(getMainFeedUrl(value, [bangumi])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = bangumi.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(bangumi.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://bgm.tv/User/sai'
      const page = bangumi.pages.readUrl(value)

      expect(page?.key).toBe('user')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = bangumi.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
