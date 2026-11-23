import { describe, expect, it } from 'bun:test'
import type { FeedEntry, UrlMatch, UrlRow } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { qiita } from './qiita.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://qiita.com/alice/feed', { key: 'qiita:posts' }],
  ['https://qiita.com/alice/feed.atom', { key: 'qiita:posts' }],
  ['http://www.qiita.com/alice/feed', { key: 'qiita:posts' }],
  ['https://qiita.com/tags/iac/feed', { key: 'qiita:tag' }],
  ['https://qiita.com/tags/cloudformation/feed.atom', { key: 'qiita:tag' }],
  ['https://qiita.com/tags/green%E9%96%A2%E6%95%B0/feed', { key: 'qiita:tag' }],
  ['https://qiita.com/Tags/iac/Feed', { key: 'qiita:tag' }],
  ['https://qiita.com/organizations/example/activities.atom', { key: 'qiita:organization' }],
  ['https://qiita.com/popular-items/feed', { key: 'qiita:popular' }],
  ['https://qiita.com/popular-items/feed.atom', { key: 'qiita:popular' }],
  ['https://qiita.com/official-columns/feed/', { key: 'qiita:zine', format: 'rss' }],
  ['https://qiita.com/official-columns/feed/atom/', { key: 'qiita:zine', format: 'atom' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://qiita.com/alice/feed.atom', 'https://qiita.com/alice/feed'],
  ['https://qiita.com/tags/cloudformation/feed.atom', 'https://qiita.com/tags/cloudformation/feed'],
  ['https://qiita.com/popular-items/feed.atom', 'https://qiita.com/popular-items/feed'],
  ['http://www.qiita.com/alice/feed', 'https://qiita.com/alice/feed'],
  [
    'http://www.qiita.com/official-columns/feed/atom/',
    'https://qiita.com/official-columns/feed/atom/',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://qiita.com/tags/python', 'tag', { tag: 'python' }],
  ['https://qiita.com/organizations/example', 'organization', { organization: 'example' }],
  ['https://qiita.com/popular-items', 'popularItems', {}],
  ['https://qiita.com/official-columns', 'officialColumns', {}],
  ['https://qiita.com/Qiita', 'user', { username: 'Qiita' }],
  ['https://www.qiita.com/user', 'user', { username: 'user' }],
  [
    'https://qiita.com/Qiita/items/some-article',
    'user',
    { username: 'Qiita', tail: ['items', 'some-article'] },
  ],
  ['https://qiita.com/tags/javascript', 'tag', { tag: 'javascript' }],
  ['https://qiita.com/tags/feed', 'tag', { tag: 'feed' }],
  ['https://qiita.com/Tags/javascript', 'tag', { tag: 'javascript' }],
  ['https://qiita.com/organizations/qiita-inc', 'organization', { organization: 'qiita-inc' }],
  ['https://qiita.com/Organizations/qiita-inc', 'organization', { organization: 'qiita-inc' }],
  ['https://qiita.com/Popular-Items', 'popularItems', {}],
  ['https://qiita.com/Official-Columns', 'officialColumns', {}],
  [
    'https://qiita.com/official-columns/some-article',
    'officialColumns',
    { tail: ['some-article'] },
  ],
]

const refusedPageValues: Array<string> = [
  'https://qiita.com/',
  'https://example.com/Qiita',
  'https://qiita.com',
  'https://example.com',
  'not-a-url',
]

describe('qiita', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(qiita.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://qiita.com/alice'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://qiita.com/tags/iac'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an organization page', () => {
      const value = 'https://qiita.com/organizations/example'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an article page', () => {
      const value = 'https://qiita.com/alice/items/0123456789abcdef0123'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an organization feed without the extension', () => {
      const value = 'https://qiita.com/organizations/example/activities'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed with another extension', () => {
      const value = 'https://qiita.com/alice/feed.rss'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on a subdomain', () => {
      const value = 'https://blog.qiita.com/alice/feed'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed path on another host', () => {
      const value = 'https://example.com/alice/feed'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the page of the tag named feed', () => {
      const value = 'https://qiita.com/tags/feed'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the page of the organization named feed', () => {
      const value = 'https://qiita.com/organizations/feed'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the Qiita Zine route with the user feed extension', () => {
      const value = 'https://qiita.com/official-columns/feed.atom'

      expect(qiita.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the Qiita Zine RSS feed', () => {
      const value = {}
      const expected = 'https://qiita.com/official-columns/feed/'

      expect(qiita.feeds.getFeedUrl('zine', value, 'rss')).toBe(expected)
    })

    it('should build the Qiita Zine Atom feed', () => {
      const value = {}
      const expected = 'https://qiita.com/official-columns/feed/atom/'

      expect(qiita.feeds.getFeedUrl('zine', value, 'atom')).toBe(expected)
    })

    it('should build the popular items feed', () => {
      const expected = 'https://qiita.com/popular-items/feed'

      expect(qiita.feeds.getFeedUrl('popular')).toBe(expected)
    })

    it('should build the feed of an organization', () => {
      const value = { organization: 'example' }
      const expected = 'https://qiita.com/organizations/example/activities.atom'

      expect(qiita.feeds.getFeedUrl('organization', value)).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = { tag: 'iac' }
      const expected = 'https://qiita.com/tags/iac/feed'

      expect(qiita.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should encode a non-ASCII tag', () => {
      const value = { tag: 'green関数' }
      const expected = 'https://qiita.com/tags/green%E9%96%A2%E6%95%B0/feed'

      expect(qiita.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should encode a # in a tag', () => {
      const value = { tag: 'c#' }
      const expected = 'https://qiita.com/tags/c%23/feed'

      expect(qiita.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should build the posts feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://qiita.com/alice/feed'

      expect(qiita.feeds.getFeedUrl('posts', value)).toBe(expected)
    })

    it('should return undefined for the posts feed of a route word in place of the user', () => {
      const value = { username: 'tags' }

      expect(qiita.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })

    it('should return undefined for the posts feed without a username', () => {
      const value = {}

      expect(qiita.feeds.getFeedUrl('posts', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the popular items feed with and without the extension', () => {
      const expected: FeedEntry = {
        uri: ['https://qiita.com/popular-items/feed', 'https://qiita.com/popular-items/feed.atom'],
        hint: { key: 'qiita:popular' },
      }

      expect(qiita.feeds.getFeedSpellings('popular')).toEqual(expected)
    })

    it('should return the tag feed with and without the extension', () => {
      const value = { tag: 'iac' }
      const expected: FeedEntry = {
        uri: ['https://qiita.com/tags/iac/feed', 'https://qiita.com/tags/iac/feed.atom'],
        hint: { key: 'qiita:tag' },
      }

      expect(qiita.feeds.getFeedSpellings('tag', value)).toEqual(expected)
    })

    it('should return the posts feed with and without the extension', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: ['https://qiita.com/alice/feed', 'https://qiita.com/alice/feed.atom'],
        hint: { key: 'qiita:posts' },
      }

      expect(qiita.feeds.getFeedSpellings('posts', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [qiita])).toBe(expected)
    })

    it('should return undefined for a posts feed already on its main URL', () => {
      const value = 'https://qiita.com/alice/feed'

      expect(getMainFeedUrl(value, [qiita])).toBeUndefined()
    })

    it('should return undefined for an organization feed already on its main URL', () => {
      const value = 'https://qiita.com/organizations/example/activities.atom'

      expect(getMainFeedUrl(value, [qiita])).toBeUndefined()
    })

    it('should return undefined for the Qiita Zine RSS feed already on its main URL', () => {
      const value = 'https://qiita.com/official-columns/feed/'

      expect(getMainFeedUrl(value, [qiita])).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://qiita.com/alice'

      expect(getMainFeedUrl(value, [qiita])).toBeUndefined()
    })

    it('should return undefined for a user feed path on another host', () => {
      const value = 'https://example.com/alice/feed.atom'

      expect(getMainFeedUrl(value, [qiita])).toBeUndefined()
    })

    it('should return undefined for the page of the tag named feed.atom', () => {
      const value = 'https://qiita.com/tags/feed.atom'

      expect(getMainFeedUrl(value, [qiita])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = qiita.pages.read(value)

      expect(page?.key).toBe(key)
      expect(page?.params).toEqual(params)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(qiita.pages.read(value)).toBeUndefined()
    })
  })
})
