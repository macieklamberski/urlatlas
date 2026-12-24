import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { bangumi } from './bangumi.js'
import type { FeedClaimCase, PageCase } from './cases.js'
import { expectFeedHint, expectRead } from './cases.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://bgm.tv/feed/user/alice/interests', { key: 'bangumi:collections' }],
  ['https://bangumi.tv/feed/user/alice/interests', { key: 'bangumi:collections' }],
  ['https://bgm.tv/feed/user/alice/timeline', { key: 'bangumi:timeline' }],
  ['https://bangumi.tv/feed/user/alice/timeline', { key: 'bangumi:timeline' }],
  ['https://bgm.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['http://bgm.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['https://bangumi.tv/feed/blog/all', { key: 'bangumi:blog' }],
  ['https://bgm.tv/feed/blog/anime', { key: 'bangumi:blog-category' }],
  ['https://bangumi.tv/feed/blog/anime', { key: 'bangumi:blog-category' }],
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
  [
    'https://bgm.tv/feed/user/sai/interests',
    'user',
    { username: 'sai', scheme: 'https', host: 'bgm.tv' },
  ],
  [
    'https://bangumi.tv/feed/user/sai/timeline',
    'user',
    { username: 'sai', scheme: 'https', host: 'bangumi.tv' },
  ],
  ['https://bgm.tv/feed/blog/all', 'home', { scheme: 'https', host: 'bgm.tv' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://bgm.tv/User/sai', 'user', { host: 'bgm.tv', username: 'sai', scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['https://example.com/user/sai', 'https://example.com/']

describe('bangumi', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(bangumi, [value, expected], false)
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
  })

  describe('forSite', () => {
    it('should build a blog category feed on bgm.tv for a page on bangumi.tv', () => {
      const value = 'https://bangumi.tv/'
      const params = { category: 'anime' }
      const expected = 'https://bgm.tv/feed/blog/anime'
      const feedUrl = bangumi.feeds.forSite(value)?.getFeedUrl('blog-category', { values: params })

      expect(feedUrl).toBe(expected)
    })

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

    it('should build the blog feed over http for a page over http', () => {
      const value = 'http://bangumi.tv/'
      const expected = 'http://bgm.tv/feed/blog/all'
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
  })

  describe('getMainFeedUrl', () => {
    it('should return the bgm.tv URL for a timeline feed on bangumi.tv', () => {
      const value = 'https://bangumi.tv/feed/user/alice/timeline'
      const expected = 'https://bgm.tv/feed/user/alice/timeline'

      expect(getMainFeedUrl(value, [bangumi])).toBe(expected)
    })

    it('should return the bgm.tv URL for a blog category feed on bangumi.tv', () => {
      const value = 'https://bangumi.tv/feed/blog/anime'
      const expected = 'https://bgm.tv/feed/blog/anime'

      expect(getMainFeedUrl(value, [bangumi])).toBe(expected)
    })

    it('should keep the scheme of a blog feed over http', () => {
      const value = 'http://bgm.tv/feed/blog/all'
      const expected = 'http://bgm.tv/feed/blog/all'

      expect(getMainFeedUrl(value, [bangumi])).toBe(expected)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://bgm.tv/user/alice'

      expect(getMainFeedUrl(value, [bangumi])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bangumi.pages, [value, key, params], false)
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
        expectRead(bangumi.pages, [value, key, params], true)
      })
    })
  })
})
